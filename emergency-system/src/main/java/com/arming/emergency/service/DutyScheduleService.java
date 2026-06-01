package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.common.Constants;
import com.arming.emergency.entity.DutyCheckin;
import com.arming.emergency.entity.DutyGroup;
import com.arming.emergency.entity.DutySchedule;
import com.arming.emergency.entity.DutyShift;
import com.arming.emergency.entity.GroupMember;
import com.arming.emergency.mapper.DutyCheckinMapper;
import com.arming.emergency.mapper.DutyGroupMapper;
import com.arming.emergency.mapper.DutyScheduleMapper;
import com.arming.emergency.mapper.DutyShiftMapper;
import com.arming.emergency.mapper.GroupMemberMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DutyScheduleService {

    private final DutyScheduleMapper dutyScheduleMapper;
    private final DutyGroupMapper dutyGroupMapper;
    private final DutyShiftMapper dutyShiftMapper;
    private final GroupMemberMapper groupMemberMapper;
    private final DutyCheckinMapper dutyCheckinMapper;

    public Map<String, Object> page(int pageNum, int pageSize, LocalDate dutyDate, String status) {
        Page<DutySchedule> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<DutySchedule> w = new LambdaQueryWrapper<>();
        if (dutyDate != null) {
            w.eq(DutySchedule::getDutyDate, dutyDate);
        }
        if (StringUtils.hasText(status)) {
            w.eq(DutySchedule::getStatus, status);
        }
        w.orderByDesc(DutySchedule::getDutyDate).orderByDesc(DutySchedule::getId);
        dutyScheduleMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    /**
     * 按日期区间与小组批量生成值班表行
     */
    @Transactional(rollbackFor = Exception.class)
    public List<DutySchedule> generate(LocalDate startDate, LocalDate endDate, List<Long> groupIds) {
        if (startDate == null || endDate == null || startDate.isAfter(endDate)) {
            throw new BusinessException("日期区间无效");
        }
        if (groupIds == null || groupIds.isEmpty()) {
            throw new BusinessException("请至少选择一个值班小组");
        }
        List<DutySchedule> created = new ArrayList<>();
        for (Long gid : groupIds) {
            DutyGroup g = dutyGroupMapper.selectById(gid);
            if (g == null) {
                continue;
            }
            DutyShift shift = g.getShiftId() != null ? dutyShiftMapper.selectById(g.getShiftId()) : null;
            long total = groupMemberMapper.selectCount(
                    new LambdaQueryWrapper<GroupMember>().eq(GroupMember::getGroupId, gid));
            LocalDate d = startDate;
            while (!d.isAfter(endDate)) {
                DutySchedule s = new DutySchedule();
                s.setGroupId(gid);
                s.setGroupName(g.getGroupName());
                s.setLeaderName(g.getLeaderName());
                s.setLeaderPhone(g.getStationPhone());
                if (shift != null) {
                    s.setShiftName(shift.getShiftName());
                    s.setShiftType(shift.getShiftType());
                    s.setShiftPeriod(shift.getShiftPeriod());
                }
                s.setDutyDate(d);
                s.setStatus(Constants.DUTY_WAIT);
                s.setCheckinCount(0);
                s.setTotalCount((int) total);
                s.setCreatedAt(LocalDateTime.now());
                dutyScheduleMapper.insert(s);
                created.add(s);
                d = d.plusDays(1);
            }
        }
        return created;
    }

    /**
     * 打卡状态：返回排班及已打卡记录
     */
    public Map<String, Object> checkinStatus(Long scheduleId) {
        DutySchedule sch = dutyScheduleMapper.selectById(scheduleId);
        if (sch == null) {
            throw new BusinessException("值班记录不存在");
        }
        List<DutyCheckin> list = dutyCheckinMapper.selectList(
                new LambdaQueryWrapper<DutyCheckin>().eq(DutyCheckin::getScheduleId, scheduleId));
        Map<String, Object> m = new HashMap<>();
        m.put("schedule", sch);
        m.put("checkins", list);
        return m;
    }

    /**
     * 值班打卡（演示规则：排班存在且状态为待值班/值班中即可打卡；生产可叠加班次前 5 分钟校验）
     */
    @Transactional(rollbackFor = Exception.class)
    public DutyCheckin checkin(Long scheduleId, Long personId, String personName) {
        DutySchedule sch = dutyScheduleMapper.selectById(scheduleId);
        if (sch == null) {
            throw new BusinessException("值班记录不存在");
        }
        if (!Constants.DUTY_WAIT.equals(sch.getStatus()) && !Constants.DUTY_ACTIVE.equals(sch.getStatus())) {
            throw new BusinessException("当前排班不可打卡");
        }
        long dup = dutyCheckinMapper.selectCount(
                new LambdaQueryWrapper<DutyCheckin>()
                        .eq(DutyCheckin::getScheduleId, scheduleId)
                        .eq(DutyCheckin::getPersonId, personId));
        if (dup > 0) {
            throw new BusinessException("已打卡，无需重复打卡");
        }
        DutyCheckin c = new DutyCheckin();
        c.setScheduleId(scheduleId);
        c.setPersonId(personId);
        c.setPersonName(personName);
        c.setCheckinAt(LocalDateTime.now());
        c.setCreatedAt(LocalDateTime.now());
        dutyCheckinMapper.insert(c);
        int cnt = sch.getCheckinCount() != null ? sch.getCheckinCount() : 0;
        sch.setCheckinCount(cnt + 1);
        if (Constants.DUTY_WAIT.equals(sch.getStatus())) {
            sch.setStatus(Constants.DUTY_ACTIVE);
        }
        dutyScheduleMapper.updateById(sch);
        return dutyCheckinMapper.selectById(c.getId());
    }
}
