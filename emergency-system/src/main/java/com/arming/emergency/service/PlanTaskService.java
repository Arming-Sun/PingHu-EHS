package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.common.Constants;
import com.arming.emergency.entity.PlanTask;
import com.arming.emergency.mapper.PlanTaskMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PlanTaskService {

    private final PlanTaskMapper planTaskMapper;

    private static final Comparator<PlanTask> BY_ORDER_THEN_ID = Comparator
            .comparing(PlanTask::getTaskOrder, Comparator.nullsLast(Integer::compareTo))
            .thenComparing(PlanTask::getId);

    /**
     * 预案保存后统一任务状态：无序任务全部为「待处置」；有序任务链仅第一项为「待处置」，其余为「未下发」。
     */
    @Transactional(rollbackFor = Exception.class)
    public void initializeDispatchState(Long planId) {
        List<PlanTask> all = planTaskMapper.selectList(
                new LambdaQueryWrapper<PlanTask>().eq(PlanTask::getPlanId, planId));
        if (all.isEmpty()) {
            return;
        }
        List<PlanTask> nonSequential = all.stream()
                .filter(t -> !Boolean.TRUE.equals(t.getIsSequential()))
                .collect(Collectors.toList());
        for (PlanTask t : nonSequential) {
            t.setTaskStatus(Constants.TASK_PENDING);
            planTaskMapper.updateById(t);
        }
        List<PlanTask> sequential = all.stream()
                .filter(t -> Boolean.TRUE.equals(t.getIsSequential()))
                .sorted(BY_ORDER_THEN_ID)
                .collect(Collectors.toList());
        for (int i = 0; i < sequential.size(); i++) {
            PlanTask t = sequential.get(i);
            t.setTaskStatus(i == 0 ? Constants.TASK_PENDING : Constants.TASK_NOT_DISPATCHED);
            planTaskMapper.updateById(t);
        }
    }

    /**
     * 完成任务：有序任务完成后自动将下一有序任务从「未下发」置为「待处置」；
     * 无序任务完成后校验无序任务是否已全部完成，并返回整个预案是否已全部完成。
     */
    @Transactional(rollbackFor = Exception.class)
    public Map<String, Object> completeTask(Long taskId) {
        PlanTask task = planTaskMapper.selectById(taskId);
        if (task == null) {
            throw new BusinessException("任务不存在");
        }
        if (!Constants.TASK_PENDING.equals(task.getTaskStatus())) {
            throw new BusinessException("仅「待处置」状态的任务可完成");
        }

        Long planId = task.getPlanId();
        List<PlanTask> allInPlan = planTaskMapper.selectList(
                new LambdaQueryWrapper<PlanTask>().eq(PlanTask::getPlanId, planId));

        if (Boolean.TRUE.equals(task.getIsSequential())) {
            assertSequentialPrerequisites(task, allInPlan);
        }

        task.setTaskStatus(Constants.TASK_DONE);
        task.setCompletedAt(LocalDateTime.now());
        planTaskMapper.updateById(task);

        PlanTask nextDispatched = null;
        if (Boolean.TRUE.equals(task.getIsSequential())) {
            List<PlanTask> refreshed = planTaskMapper.selectList(
                    new LambdaQueryWrapper<PlanTask>().eq(PlanTask::getPlanId, planId));
            List<PlanTask> sequentialOrdered = refreshed.stream()
                    .filter(t -> Boolean.TRUE.equals(t.getIsSequential()))
                    .sorted(BY_ORDER_THEN_ID)
                    .collect(Collectors.toList());
            int idx = indexOfTask(sequentialOrdered, taskId);
            if (idx >= 0 && idx < sequentialOrdered.size() - 1) {
                PlanTask next = sequentialOrdered.get(idx + 1);
                if (Constants.TASK_NOT_DISPATCHED.equals(next.getTaskStatus())) {
                    next.setTaskStatus(Constants.TASK_PENDING);
                    planTaskMapper.updateById(next);
                    nextDispatched = planTaskMapper.selectById(next.getId());
                }
            }
        }

        List<PlanTask> latest = planTaskMapper.selectList(
                new LambdaQueryWrapper<PlanTask>().eq(PlanTask::getPlanId, planId));

        Map<String, Object> body = new HashMap<>();
        body.put("task", planTaskMapper.selectById(taskId));
        body.put("nextDispatchedTask", nextDispatched);

        boolean unorderedTasksAllCompleted = latest.stream()
                .filter(t -> !Boolean.TRUE.equals(t.getIsSequential()))
                .allMatch(t -> Constants.TASK_DONE.equals(t.getTaskStatus()));

        boolean planAllTasksCompleted = latest.stream()
                .allMatch(t -> Constants.TASK_DONE.equals(t.getTaskStatus()));

        body.put("unorderedTasksAllCompleted", unorderedTasksAllCompleted);
        body.put("planAllTasksCompleted", planAllTasksCompleted);

        return body;
    }

    /**
     * 有序任务：必须按序号依次完成，前置有序任务须已为「已处置」。
     */
    private void assertSequentialPrerequisites(PlanTask current, List<PlanTask> allInPlan) {
        List<PlanTask> sequentialOrdered = allInPlan.stream()
                .filter(t -> Boolean.TRUE.equals(t.getIsSequential()))
                .sorted(BY_ORDER_THEN_ID)
                .collect(Collectors.toList());
        for (PlanTask p : sequentialOrdered) {
            if (p.getId().equals(current.getId())) {
                break;
            }
            if (!Constants.TASK_DONE.equals(p.getTaskStatus())) {
                throw new BusinessException("请先完成前置有序任务：" + p.getTaskName());
            }
        }
    }

    private static int indexOfTask(List<PlanTask> ordered, Long taskId) {
        for (int i = 0; i < ordered.size(); i++) {
            if (ordered.get(i).getId().equals(taskId)) {
                return i;
            }
        }
        return -1;
    }
}
