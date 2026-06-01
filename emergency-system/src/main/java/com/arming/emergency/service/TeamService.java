package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.RescueTeam;
import com.arming.emergency.entity.TeamMember;
import com.arming.emergency.mapper.RescueTeamMapper;
import com.arming.emergency.mapper.TeamMemberMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class TeamService {

    private final RescueTeamMapper rescueTeamMapper;
    private final TeamMemberMapper teamMemberMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword) {
        Page<RescueTeam> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<RescueTeam> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.like(RescueTeam::getTeamName, keyword);
        }
        w.orderByDesc(RescueTeam::getId);
        rescueTeamMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public RescueTeam create(RescueTeam body) {
        body.setId(null);
        if (body.getTeamSize() == null) {
            body.setTeamSize(0);
        }
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        rescueTeamMapper.insert(body);
        return rescueTeamMapper.selectById(body.getId());
    }

    public RescueTeam update(Long id, RescueTeam body) {
        if (rescueTeamMapper.selectById(id) == null) {
            throw new BusinessException("队伍不存在");
        }
        body.setId(id);
        body.setUpdatedAt(LocalDateTime.now());
        rescueTeamMapper.updateById(body);
        refreshTeamSize(id);
        return rescueTeamMapper.selectById(id);
    }

    public void delete(Long id) {
        long mc = teamMemberMapper.selectCount(new LambdaQueryWrapper<TeamMember>().eq(TeamMember::getTeamId, id));
        if (mc > 0) {
            throw new BusinessException("请先移除队员后再删除队伍");
        }
        rescueTeamMapper.deleteById(id);
    }

    public TeamMember addMember(Long teamId, TeamMember member) {
        if (rescueTeamMapper.selectById(teamId) == null) {
            throw new BusinessException("队伍不存在");
        }
        member.setId(null);
        member.setTeamId(teamId);
        member.setCreatedAt(LocalDateTime.now());
        teamMemberMapper.insert(member);
        refreshTeamSize(teamId);
        return teamMemberMapper.selectById(member.getId());
    }

    public TeamMember updateMember(Long memberId, TeamMember member) {
        TeamMember db = teamMemberMapper.selectById(memberId);
        if (db == null) {
            throw new BusinessException("队员不存在");
        }
        member.setId(memberId);
        teamMemberMapper.updateById(member);
        refreshTeamSize(db.getTeamId());
        return teamMemberMapper.selectById(memberId);
    }

    public void deleteMember(Long memberId) {
        TeamMember db = teamMemberMapper.selectById(memberId);
        if (db == null) {
            throw new BusinessException("队员不存在");
        }
        Long teamId = db.getTeamId();
        teamMemberMapper.deleteById(memberId);
        refreshTeamSize(teamId);
    }

    private void refreshTeamSize(Long teamId) {
        long n = teamMemberMapper.selectCount(new LambdaQueryWrapper<TeamMember>().eq(TeamMember::getTeamId, teamId));
        RescueTeam t = rescueTeamMapper.selectById(teamId);
        if (t != null) {
            t.setTeamSize((int) n);
            t.setUpdatedAt(LocalDateTime.now());
            rescueTeamMapper.updateById(t);
        }
    }
}
