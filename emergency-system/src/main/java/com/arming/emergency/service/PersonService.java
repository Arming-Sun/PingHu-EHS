package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.EmergencyPerson;
import com.arming.emergency.entity.GroupMember;
import com.arming.emergency.entity.RescueTeam;
import com.arming.emergency.mapper.EmergencyPersonMapper;
import com.arming.emergency.mapper.GroupMemberMapper;
import com.arming.emergency.mapper.RescueTeamMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PersonService {

    private final EmergencyPersonMapper emergencyPersonMapper;
    private final GroupMemberMapper groupMemberMapper;
    private final RescueTeamMapper rescueTeamMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword) {
        Page<EmergencyPerson> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<EmergencyPerson> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.and(q -> q.like(EmergencyPerson::getPersonName, keyword).or().like(EmergencyPerson::getPhone, keyword));
        }
        w.orderByDesc(EmergencyPerson::getId);
        emergencyPersonMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public EmergencyPerson create(EmergencyPerson body) {
        body.setId(null);
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        emergencyPersonMapper.insert(body);
        return emergencyPersonMapper.selectById(body.getId());
    }

    public EmergencyPerson update(Long id, EmergencyPerson body) {
        if (emergencyPersonMapper.selectById(id) == null) {
            throw new BusinessException("人员不存在");
        }
        body.setId(id);
        body.setUpdatedAt(LocalDateTime.now());
        emergencyPersonMapper.updateById(body);
        return emergencyPersonMapper.selectById(id);
    }

    public void delete(Long id) {
        EmergencyPerson p = emergencyPersonMapper.selectById(id);
        if (p == null) {
            throw new BusinessException("人员不存在");
        }
        long gm = groupMemberMapper.selectCount(new LambdaQueryWrapper<GroupMember>().eq(GroupMember::getPersonId, id));
        if (gm > 0) {
            throw new BusinessException("人员已关联值班小组，无法删除");
        }
        long tm = rescueTeamMapper.selectCount(new LambdaQueryWrapper<RescueTeam>().eq(RescueTeam::getLeaderId, id));
        if (tm > 0) {
            throw new BusinessException("人员为救援队伍负责人，无法删除");
        }
        emergencyPersonMapper.deleteById(id);
    }
}
