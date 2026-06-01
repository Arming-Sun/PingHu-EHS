package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.EmergencyMaterial;
import com.arming.emergency.entity.MaterialStation;
import com.arming.emergency.mapper.EmergencyMaterialMapper;
import com.arming.emergency.mapper.MaterialStationMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class StationService {

    private final MaterialStationMapper materialStationMapper;
    private final EmergencyMaterialMapper emergencyMaterialMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword) {
        Page<MaterialStation> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<MaterialStation> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.like(MaterialStation::getStationName, keyword);
        }
        w.orderByDesc(MaterialStation::getId);
        materialStationMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public MaterialStation create(MaterialStation body) {
        body.setId(null);
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        materialStationMapper.insert(body);
        return materialStationMapper.selectById(body.getId());
    }

    public MaterialStation update(Long id, MaterialStation body) {
        if (materialStationMapper.selectById(id) == null) {
            throw new BusinessException("站点不存在");
        }
        body.setId(id);
        body.setUpdatedAt(LocalDateTime.now());
        materialStationMapper.updateById(body);
        return materialStationMapper.selectById(id);
    }

    @Transactional(rollbackFor = Exception.class)
    public void delete(Long id) {
        long cnt = emergencyMaterialMapper.selectCount(
                new LambdaQueryWrapper<EmergencyMaterial>().eq(EmergencyMaterial::getStationId, id));
        if (cnt > 0) {
            throw new BusinessException("站点下存在物资，无法删除");
        }
        materialStationMapper.deleteById(id);
    }
}
