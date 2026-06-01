package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.entity.EventType;
import com.arming.emergency.mapper.EventTypeMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class EventTypeService {

    private final EventTypeMapper eventTypeMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String status) {
        Page<EventType> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<EventType> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(status)) {
            w.eq(EventType::getStatus, status);
        }
        w.orderByAsc(EventType::getSortOrder).orderByAsc(EventType::getId);
        eventTypeMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public EventType create(EventType body) {
        body.setId(null);
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        if (!StringUtils.hasText(body.getStatus())) {
            body.setStatus("启用");
        }
        eventTypeMapper.insert(body);
        return eventTypeMapper.selectById(body.getId());
    }

    public EventType update(Long id, EventType body) {
        EventType db = eventTypeMapper.selectById(id);
        if (db == null) {
            throw new com.arming.emergency.common.BusinessException("事件类型不存在");
        }
        body.setId(id);
        body.setUpdatedAt(LocalDateTime.now());
        eventTypeMapper.updateById(body);
        return eventTypeMapper.selectById(id);
    }

    public void delete(Long id) {
        eventTypeMapper.deleteById(id);
    }
}
