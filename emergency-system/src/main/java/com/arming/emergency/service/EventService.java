package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.common.Constants;
import com.arming.emergency.common.UserContextHolder;
import com.arming.emergency.entity.EmergencyEvent;
import com.arming.emergency.entity.EventTimeline;
import com.arming.emergency.mapper.EmergencyEventMapper;
import com.arming.emergency.mapper.EventTimelineMapper;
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
public class EventService {

    private final EmergencyEventMapper emergencyEventMapper;
    private final EventTimelineMapper eventTimelineMapper;
    private final CodeGenerateService codeGenerateService;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword, String status) {
        Page<EmergencyEvent> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<EmergencyEvent> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.and(q -> q.like(EmergencyEvent::getEventName, keyword)
                    .or().like(EmergencyEvent::getEventCode, keyword));
        }
        if (StringUtils.hasText(status)) {
            w.eq(EmergencyEvent::getStatus, status);
        }
        w.orderByDesc(EmergencyEvent::getCreatedAt);
        emergencyEventMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    @Transactional(rollbackFor = Exception.class)
    public EmergencyEvent create(EmergencyEvent body) {
        body.setId(null);
        body.setEventCode(codeGenerateService.nextEventCode());
        if (!StringUtils.hasText(body.getStatus())) {
            body.setStatus(Constants.EVENT_PENDING);
        }
        Long uid = UserContextHolder.getUserId();
        body.setReporterId(uid);
        LocalDateTime now = LocalDateTime.now();
        body.setReportedAt(now);
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        emergencyEventMapper.insert(body);
        appendTimeline(body.getId(), "事件上报", body.getEventName(), null, uid, null, "创建应急事件", Constants.EVENT_PENDING);
        return emergencyEventMapper.selectById(body.getId());
    }

    public EmergencyEvent getById(Long id) {
        EmergencyEvent e = emergencyEventMapper.selectById(id);
        if (e == null) {
            throw new BusinessException("事件不存在");
        }
        return e;
    }

    @Transactional(rollbackFor = Exception.class)
    public EmergencyEvent respond(Long id, Long planId) {
        EmergencyEvent e = getById(id);
        if (!Constants.EVENT_PENDING.equals(e.getStatus())) {
            throw new BusinessException("仅待处理事件可启动预案");
        }
        e.setPlanId(planId);
        e.setStatus(Constants.EVENT_RESPONDING);
        e.setUpdatedAt(LocalDateTime.now());
        emergencyEventMapper.updateById(e);
        Long uid = UserContextHolder.getUserId();
        appendTimeline(id, "预案启动", "启动应急处置", null, uid, null, "关联预案 ID=" + planId, Constants.EVENT_RESPONDING);
        appendTimeline(id, "预案执行", "预案执行中", null, uid, null, "处置任务已下发", Constants.EVENT_RESPONDING);
        return emergencyEventMapper.selectById(id);
    }

    @Transactional(rollbackFor = Exception.class)
    public EmergencyEvent clear(Long id, String reason) {
        EmergencyEvent e = getById(id);
        if (!Constants.EVENT_PENDING.equals(e.getStatus()) && !Constants.EVENT_RESPONDING.equals(e.getStatus())) {
            throw new BusinessException("当前状态不可消警");
        }
        e.setStatus(Constants.EVENT_CLEARED);
        e.setClearedReason(reason);
        e.setClearedAt(LocalDateTime.now());
        e.setUpdatedAt(LocalDateTime.now());
        emergencyEventMapper.updateById(e);
        appendTimeline(id, "事件接警", "消警", null, UserContextHolder.getUserId(), null,
                "消警原因：" + reason, Constants.EVENT_CLEARED);
        return emergencyEventMapper.selectById(id);
    }

    @Transactional(rollbackFor = Exception.class)
    public EmergencyEvent close(Long id, String closedResult) {
        EmergencyEvent e = getById(id);
        if (!Constants.EVENT_RESPONDING.equals(e.getStatus()) && !Constants.EVENT_CLEARED.equals(e.getStatus())) {
            throw new BusinessException("仅响应中或已消警事件可关闭");
        }
        Long uid = UserContextHolder.getUserId();
        e.setStatus(Constants.EVENT_CLOSED);
        e.setClosedAt(LocalDateTime.now());
        e.setClosedBy(uid);
        e.setClosedResult(closedResult);
        e.setUpdatedAt(LocalDateTime.now());
        emergencyEventMapper.updateById(e);
        appendTimeline(id, "事件关闭", "关闭事件", null, uid, null, closedResult, Constants.EVENT_CLOSED);
        return emergencyEventMapper.selectById(id);
    }

    @Transactional(rollbackFor = Exception.class)
    public void delete(Long id) {
        EmergencyEvent e = getById(id);
        if (Constants.EVENT_RESPONDING.equals(e.getStatus())) {
            throw new BusinessException("响应中的事件不可删除");
        }
        eventTimelineMapper.delete(new LambdaQueryWrapper<EventTimeline>().eq(EventTimeline::getEventId, id));
        emergencyEventMapper.deleteById(id);
    }

    public List<EventTimeline> timeline(Long eventId) {
        getById(eventId);
        return eventTimelineMapper.selectList(
                new LambdaQueryWrapper<EventTimeline>()
                        .eq(EventTimeline::getEventId, eventId)
                        .orderByAsc(EventTimeline::getCreatedAt));
    }

    private void appendTimeline(Long eventId, String nodeType, String nodeName, Long taskId,
                                Long operatorId, String operatorName, String desc, String status) {
        EventTimeline t = new EventTimeline();
        t.setEventId(eventId);
        t.setNodeType(nodeType);
        t.setNodeName(nodeName);
        t.setTaskId(taskId);
        t.setOperatorId(operatorId);
        if (!StringUtils.hasText(operatorName) && operatorId != null) {
            operatorName = String.valueOf(operatorId);
        }
        t.setOperatorName(operatorName);
        t.setOperationDesc(desc);
        t.setStatus(status);
        t.setOperatedAt(LocalDateTime.now());
        t.setCreatedAt(LocalDateTime.now());
        eventTimelineMapper.insert(t);
    }
}
