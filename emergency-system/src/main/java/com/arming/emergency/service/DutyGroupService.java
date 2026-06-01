package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.entity.DutyGroup;
import com.arming.emergency.entity.GroupMember;
import com.arming.emergency.mapper.DutyGroupMapper;
import com.arming.emergency.mapper.GroupMemberMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DutyGroupService {

    private final DutyGroupMapper dutyGroupMapper;
    private final GroupMemberMapper groupMemberMapper;

    public Map<String, Object> page(int pageNum, int pageSize, String keyword) {
        Page<DutyGroup> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<DutyGroup> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.like(DutyGroup::getGroupName, keyword);
        }
        w.orderByDesc(DutyGroup::getId);
        dutyGroupMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public DutyGroup create(DutyGroup body) {
        body.setId(null);
        if (body.getGroupSize() == null) {
            body.setGroupSize(0);
        }
        LocalDateTime now = LocalDateTime.now();
        body.setCreatedAt(now);
        body.setUpdatedAt(now);
        dutyGroupMapper.insert(body);
        return dutyGroupMapper.selectById(body.getId());
    }

    public DutyGroup update(Long id, DutyGroup body) {
        if (dutyGroupMapper.selectById(id) == null) {
            throw new BusinessException("小组不存在");
        }
        body.setId(id);
        body.setUpdatedAt(LocalDateTime.now());
        dutyGroupMapper.updateById(body);
        refreshGroupSize(id);
        return dutyGroupMapper.selectById(id);
    }

    public void delete(Long id) {
        long mc = groupMemberMapper.selectCount(new LambdaQueryWrapper<GroupMember>().eq(GroupMember::getGroupId, id));
        if (mc > 0) {
            throw new BusinessException("请先移除小组成员后再删除小组");
        }
        dutyGroupMapper.deleteById(id);
    }

    public GroupMember addMember(Long groupId, GroupMember member) {
        if (dutyGroupMapper.selectById(groupId) == null) {
            throw new BusinessException("小组不存在");
        }
        member.setId(null);
        member.setGroupId(groupId);
        member.setCreatedAt(LocalDateTime.now());
        groupMemberMapper.insert(member);
        refreshGroupSize(groupId);
        return groupMemberMapper.selectById(member.getId());
    }

    public GroupMember updateMember(Long memberId, GroupMember member) {
        GroupMember db = groupMemberMapper.selectById(memberId);
        if (db == null) {
            throw new BusinessException("小组成员不存在");
        }
        member.setId(memberId);
        groupMemberMapper.updateById(member);
        refreshGroupSize(db.getGroupId());
        return groupMemberMapper.selectById(memberId);
    }

    public void deleteMember(Long memberId) {
        GroupMember db = groupMemberMapper.selectById(memberId);
        if (db == null) {
            throw new BusinessException("小组成员不存在");
        }
        Long gid = db.getGroupId();
        groupMemberMapper.deleteById(memberId);
        refreshGroupSize(gid);
    }

    private void refreshGroupSize(Long groupId) {
        long n = groupMemberMapper.selectCount(new LambdaQueryWrapper<GroupMember>().eq(GroupMember::getGroupId, groupId));
        DutyGroup g = dutyGroupMapper.selectById(groupId);
        if (g != null) {
            g.setGroupSize((int) n);
            g.setUpdatedAt(LocalDateTime.now());
            dutyGroupMapper.updateById(g);
        }
    }
}
