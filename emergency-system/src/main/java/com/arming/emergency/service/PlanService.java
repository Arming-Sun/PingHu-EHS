package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.EmergencyPlan;
import com.arming.emergency.entity.PlanReview;
import com.arming.emergency.entity.PlanTask;
import com.arming.emergency.mapper.EmergencyPlanMapper;
import com.arming.emergency.mapper.PlanReviewMapper;
import com.arming.emergency.mapper.PlanTaskMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PlanService {

    private final EmergencyPlanMapper emergencyPlanMapper;
    private final PlanTaskMapper planTaskMapper;
    private final PlanReviewMapper planReviewMapper;
    private final CodeGenerateService codeGenerateService;
    private final PlanTaskService planTaskService;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword, String status) {
        Page<EmergencyPlan> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<EmergencyPlan> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.and(q -> q.like(EmergencyPlan::getPlanName, keyword).or().like(EmergencyPlan::getPlanCode, keyword));
        }
        if (StringUtils.hasText(status)) {
            w.eq(EmergencyPlan::getStatus, status);
        }
        w.orderByDesc(EmergencyPlan::getCreatedAt);
        emergencyPlanMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    @Transactional(rollbackFor = Exception.class)
    public EmergencyPlan create(EmergencyPlan plan, List<PlanTask> tasks) {
        plan.setId(null);
        plan.setPlanCode(codeGenerateService.nextPlanCode());
        LocalDateTime now = LocalDateTime.now();
        plan.setCreatedAt(now);
        plan.setUpdatedAt(now);
        if (!StringUtils.hasText(plan.getStatus())) {
            plan.setStatus("启用");
        }
        emergencyPlanMapper.insert(plan);
        saveTasks(plan.getId(), tasks);
        planTaskService.initializeDispatchState(plan.getId());
        return emergencyPlanMapper.selectById(plan.getId());
    }

    public Map<String, Object> detail(Long id) {
        EmergencyPlan plan = emergencyPlanMapper.selectById(id);
        if (plan == null) {
            throw new BusinessException("预案不存在");
        }
        List<PlanTask> tasks = planTaskMapper.selectList(
                new LambdaQueryWrapper<PlanTask>().eq(PlanTask::getPlanId, id).orderByAsc(PlanTask::getTaskOrder));
        Map<String, Object> m = new HashMap<>();
        m.put("plan", plan);
        m.put("tasks", tasks);
        return m;
    }

    @Transactional(rollbackFor = Exception.class)
    public EmergencyPlan update(Long id, EmergencyPlan plan, List<PlanTask> tasks) {
        EmergencyPlan db = emergencyPlanMapper.selectById(id);
        if (db == null) {
            throw new BusinessException("预案不存在");
        }
        plan.setId(id);
        plan.setUpdatedAt(LocalDateTime.now());
        plan.setPlanCode(db.getPlanCode());
        emergencyPlanMapper.updateById(plan);
        planTaskMapper.delete(new LambdaQueryWrapper<PlanTask>().eq(PlanTask::getPlanId, id));
        saveTasks(id, tasks);
        planTaskService.initializeDispatchState(id);
        return emergencyPlanMapper.selectById(id);
    }

    private void saveTasks(Long planId, List<PlanTask> tasks) {
        if (tasks == null || tasks.isEmpty()) {
            return;
        }
        int order = 1;
        for (PlanTask t : tasks) {
            t.setId(null);
            t.setPlanId(planId);
            if (t.getTaskOrder() == null) {
                t.setTaskOrder(order++);
            }
            // 具体状态由 initializeDispatchState 统一设置（无序=待处置，有序链=首个待处置其余未下发）
            t.setTaskStatus(null);
            if (t.getIsSequential() == null) {
                t.setIsSequential(Boolean.FALSE);
            }
            t.setCreatedAt(LocalDateTime.now());
            planTaskMapper.insert(t);
        }
    }

    public EmergencyPlan updateStatus(Long id, String status) {
        EmergencyPlan db = emergencyPlanMapper.selectById(id);
        if (db == null) {
            throw new BusinessException("预案不存在");
        }
        db.setStatus(status);
        db.setUpdatedAt(LocalDateTime.now());
        emergencyPlanMapper.updateById(db);
        return db;
    }

    @Transactional(rollbackFor = Exception.class)
    public PlanReview review(Long planId, PlanReview review) {
        if (emergencyPlanMapper.selectById(planId) == null) {
            throw new BusinessException("预案不存在");
        }
        review.setId(null);
        review.setPlanId(planId);
        if (review.getReviewAt() == null) {
            review.setReviewAt(LocalDateTime.now());
        }
        review.setCreatedAt(LocalDateTime.now());
        planReviewMapper.insert(review);
        return planReviewMapper.selectById(review.getId());
    }

    @Transactional(rollbackFor = Exception.class)
    public void delete(Long id) {
        if (emergencyPlanMapper.selectById(id) == null) {
            throw new BusinessException("预案不存在");
        }
        planTaskMapper.delete(new LambdaQueryWrapper<PlanTask>().eq(PlanTask::getPlanId, id));
        planReviewMapper.delete(new LambdaQueryWrapper<PlanReview>().eq(PlanReview::getPlanId, id));
        emergencyPlanMapper.deleteById(id);
    }
}
