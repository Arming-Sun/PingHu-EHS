package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("duty_shift")
public class DutyShift {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String shiftName;
    private String shiftType;
    private String shiftPeriod;
    private LocalDateTime createdAt;
}
