package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.EmergencyExpert;
import com.arming.emergency.mapper.EmergencyExpertMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ExpertService {

    private final EmergencyExpertMapper emergencyExpertMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword) {
        Page<EmergencyExpert> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<EmergencyExpert> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.and(q -> q.like(EmergencyExpert::getExpertName, keyword).or().like(EmergencyExpert::getProfession, keyword));
        }
        w.orderByDesc(EmergencyExpert::getId);
        emergencyExpertMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public EmergencyExpert create(EmergencyExpert body) {
        body.setId(null);
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        emergencyExpertMapper.insert(body);
        return emergencyExpertMapper.selectById(body.getId());
    }

    public EmergencyExpert update(Long id, EmergencyExpert body) {
        if (emergencyExpertMapper.selectById(id) == null) {
            throw new BusinessException("专家不存在");
        }
        body.setId(id);
        body.setUpdatedAt(LocalDateTime.now());
        emergencyExpertMapper.updateById(body);
        return emergencyExpertMapper.selectById(id);
    }

    public void delete(Long id) {
        if (emergencyExpertMapper.selectById(id) == null) {
            throw new BusinessException("专家不存在");
        }
        emergencyExpertMapper.deleteById(id);
    }
}
