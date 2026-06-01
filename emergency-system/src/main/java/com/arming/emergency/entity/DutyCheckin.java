package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("duty_checkin")
public class DutyCheckin {

    @TableId(type = IdType.AUTO)
    private Long id;
    private Long scheduleId;
    private Long personId;
    private String personName;
    private LocalDateTime checkinAt;
    private LocalDateTime createdAt;
}
