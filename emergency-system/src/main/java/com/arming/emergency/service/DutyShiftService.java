package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.DutyShift;
import com.arming.emergency.mapper.DutyShiftMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DutyShiftService {

    private final DutyShiftMapper dutyShiftMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword) {
        Page<DutyShift> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<DutyShift> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.like(DutyShift::getShiftName, keyword);
        }
        w.orderByDesc(DutyShift::getId);
        dutyShiftMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public DutyShift create(DutyShift body) {
        body.setId(null);
        body.setCreatedAt(LocalDateTime.now());
        dutyShiftMapper.insert(body);
        return dutyShiftMapper.selectById(body.getId());
    }

    public DutyShift update(Long id, DutyShift body) {
        if (dutyShiftMapper.selectById(id) == null) {
            throw new BusinessException("班次不存在");
        }
        body.setId(id);
        dutyShiftMapper.updateById(body);
        return dutyShiftMapper.selectById(id);
    }

    public void delete(Long id) {
        dutyShiftMapper.deleteById(id);
    }
}
