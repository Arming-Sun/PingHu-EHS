package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("duty_group")
public class DutyGroup {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String groupName;
    private Long stationId;
    private String stationPhone;
    private Long shiftId;
    private Long leaderId;
    private String leaderName;
    private Integer groupSize;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
