package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.EmergencyMaterial;
import com.arming.emergency.mapper.EmergencyMaterialMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class MaterialService {

    private final EmergencyMaterialMapper emergencyMaterialMapper;
    private final CodeGenerateService codeGenerateService;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword, Long stationId) {
        Page<EmergencyMaterial> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<EmergencyMaterial> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.and(q -> q.like(EmergencyMaterial::getMaterialName, keyword)
                    .or().like(EmergencyMaterial::getMaterialCode, keyword));
        }
        if (stationId != null) {
            w.eq(EmergencyMaterial::getStationId, stationId);
        }
        w.orderByDesc(EmergencyMaterial::getId);
        emergencyMaterialMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public EmergencyMaterial create(EmergencyMaterial body) {
        body.setId(null);
        body.setMaterialCode(codeGenerateService.nextMaterialCode());
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        emergencyMaterialMapper.insert(body);
        return emergencyMaterialMapper.selectById(body.getId());
    }

    public EmergencyMaterial update(Long id, EmergencyMaterial body) {
        if (emergencyMaterialMapper.selectById(id) == null) {
            throw new BusinessException("物资不存在");
        }
        EmergencyMaterial db = emergencyMaterialMapper.selectById(id);
        body.setId(id);
        body.setMaterialCode(db.getMaterialCode());
        body.setUpdatedAt(LocalDateTime.now());
        emergencyMaterialMapper.updateById(body);
        return emergencyMaterialMapper.selectById(id);
    }

    public void delete(Long id) {
        if (emergencyMaterialMapper.selectById(id) == null) {
            throw new BusinessException("物资不存在");
        }
        emergencyMaterialMapper.deleteById(id);
    }
}
