package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.FireStation;
import com.arming.emergency.entity.StationEquipment;
import com.arming.emergency.mapper.FireStationMapper;
import com.arming.emergency.mapper.StationEquipmentMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class FireStationService {

    private final FireStationMapper fireStationMapper;
    private final StationEquipmentMapper stationEquipmentMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword) {
        Page<FireStation> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<FireStation> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.like(FireStation::getStationName, keyword);
        }
        w.orderByDesc(FireStation::getId);
        fireStationMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public FireStation create(FireStation body) {
        body.setId(null);
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        fireStationMapper.insert(body);
        return fireStationMapper.selectById(body.getId());
    }

    public FireStation update(Long id, FireStation body) {
        if (fireStationMapper.selectById(id) == null) {
            throw new BusinessException("消防站不存在");
        }
        body.setId(id);
        body.setUpdatedAt(LocalDateTime.now());
        fireStationMapper.updateById(body);
        return fireStationMapper.selectById(id);
    }

    @Transactional(rollbackFor = Exception.class)
    public void delete(Long id) {
        if (fireStationMapper.selectById(id) == null) {
            throw new BusinessException("消防站不存在");
        }
        stationEquipmentMapper.delete(new LambdaQueryWrapper<StationEquipment>().eq(StationEquipment::getStationId, id));
        fireStationMapper.deleteById(id);
    }

    public StationEquipment addEquipment(Long stationId, StationEquipment equipment) {
        if (fireStationMapper.selectById(stationId) == null) {
            throw new BusinessException("消防站不存在");
        }
        equipment.setId(null);
        equipment.setStationId(stationId);
        equipment.setCreatedAt(LocalDateTime.now());
        stationEquipmentMapper.insert(equipment);
        return stationEquipmentMapper.selectById(equipment.getId());
    }

    public StationEquipment updateEquipment(Long equipmentId, StationEquipment equipment) {
        StationEquipment db = stationEquipmentMapper.selectById(equipmentId);
        if (db == null) {
            throw new BusinessException("装备不存在");
        }
        equipment.setId(equipmentId);
        stationEquipmentMapper.updateById(equipment);
        return stationEquipmentMapper.selectById(equipmentId);
    }

    public void deleteEquipment(Long equipmentId) {
        if (stationEquipmentMapper.selectById(equipmentId) == null) {
            throw new BusinessException("装备不存在");
        }
        stationEquipmentMapper.deleteById(equipmentId);
    }
}
