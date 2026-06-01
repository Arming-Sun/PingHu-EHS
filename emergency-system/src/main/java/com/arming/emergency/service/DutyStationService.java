package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.DutyGroup;
import com.arming.emergency.entity.DutyStation;
import com.arming.emergency.mapper.DutyGroupMapper;
import com.arming.emergency.mapper.DutyStationMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DutyStationService {

    private final DutyStationMapper dutyStationMapper;
    private final DutyGroupMapper dutyGroupMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword) {
        Page<DutyStation> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<DutyStation> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.like(DutyStation::getStationName, keyword);
        }
        w.orderByDesc(DutyStation::getId);
        dutyStationMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public DutyStation create(DutyStation body) {
        body.setId(null);
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        dutyStationMapper.insert(body);
        return dutyStationMapper.selectById(body.getId());
    }

    public DutyStation update(Long id, DutyStation body) {
        if (dutyStationMapper.selectById(id) == null) {
            throw new BusinessException("岗亭不存在");
        }
        body.setId(id);
        body.setUpdatedAt(LocalDateTime.now());
        dutyStationMapper.updateById(body);
        return dutyStationMapper.selectById(id);
    }

    public void delete(Long id) {
        long c = dutyGroupMapper.selectCount(new LambdaQueryWrapper<DutyGroup>().eq(DutyGroup::getStationId, id));
        if (c > 0) {
            throw new BusinessException("岗亭已关联值班小组，无法删除");
        }
        dutyStationMapper.deleteById(id);
    }
}
