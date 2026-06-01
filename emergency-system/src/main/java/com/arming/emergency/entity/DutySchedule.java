package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("duty_schedule")
public class DutySchedule {

    @TableId(type = IdType.AUTO)
    private Long id;
    private Long groupId;
    private String groupName;
    private String leaderName;
    private String leaderPhone;
    private String shiftName;
    private String shiftType;
    private String shiftPeriod;
    private LocalDate dutyDate;
    private String status;
    private Integer checkinCount;
    private Integer totalCount;
    private LocalDateTime createdAt;
}
