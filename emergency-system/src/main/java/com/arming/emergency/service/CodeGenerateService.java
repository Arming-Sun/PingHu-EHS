package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.arming.emergency.entity.EmergencyEvent;
import com.arming.emergency.entity.EmergencyMaterial;
import com.arming.emergency.entity.EmergencyPlan;
import com.arming.emergency.mapper.EmergencyEventMapper;
import com.arming.emergency.mapper.EmergencyMaterialMapper;
import com.arming.emergency.mapper.EmergencyPlanMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class CodeGenerateService {

    private static final DateTimeFormatter DAY = DateTimeFormatter.BASIC_ISO_DATE;

    private final EmergencyEventMapper emergencyEventMapper;
    private final EmergencyPlanMapper emergencyPlanMapper;
    private final EmergencyMaterialMapper emergencyMaterialMapper;

    /**
     * EJ + yyyyMMdd + 6 位序号
     */
    public String nextEventCode() {
        String prefix = "EJ" + LocalDate.now().format(DAY);
        EmergencyEvent last = emergencyEventMapper.selectOne(
                new LambdaQueryWrapper<EmergencyEvent>()
                        .likeRight(EmergencyEvent::getEventCode, prefix)
                        .orderByDesc(EmergencyEvent::getEventCode)
                        .last("LIMIT 1"));
        int next = 1;
        if (last != null && last.getEventCode() != null && last.getEventCode().startsWith(prefix)) {
            String tail = last.getEventCode().substring(prefix.length());
            try {
                next = Integer.parseInt(tail) + 1;
            } catch (NumberFormatException ignored) {
                next = 1;
            }
        }
        return prefix + String.format("%06d", next);
    }

    /**
     * YA + yyyyMMdd + 3 位序号
     */
    public String nextPlanCode() {
        String prefix = "YA" + LocalDate.now().format(DAY);
        EmergencyPlan last = emergencyPlanMapper.selectOne(
                new LambdaQueryWrapper<EmergencyPlan>()
                        .likeRight(EmergencyPlan::getPlanCode, prefix)
                        .orderByDesc(EmergencyPlan::getPlanCode)
                        .last("LIMIT 1"));
        int next = 1;
        if (last != null && last.getPlanCode() != null && last.getPlanCode().startsWith(prefix)) {
            String tail = last.getPlanCode().substring(prefix.length());
            try {
                next = Integer.parseInt(tail) + 1;
            } catch (NumberFormatException ignored) {
                next = 1;
            }
        }
        return prefix + String.format("%03d", next);
    }

    /**
     * WZ + yyyyMMdd + 3 位序号
     */
    public String nextMaterialCode() {
        String prefix = "WZ" + LocalDate.now().format(DAY);
        EmergencyMaterial last = emergencyMaterialMapper.selectOne(
                new LambdaQueryWrapper<EmergencyMaterial>()
                        .likeRight(EmergencyMaterial::getMaterialCode, prefix)
                        .orderByDesc(EmergencyMaterial::getMaterialCode)
                        .last("LIMIT 1"));
        int next = 1;
        if (last != null && last.getMaterialCode() != null && last.getMaterialCode().startsWith(prefix)) {
            String tail = last.getMaterialCode().substring(prefix.length());
            try {
                next = Integer.parseInt(tail) + 1;
            } catch (NumberFormatException ignored) {
                next = 1;
            }
        }
        return prefix + String.format("%03d", next);
    }
}
