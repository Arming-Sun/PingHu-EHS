package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@TableName("emergency_event")
public class EmergencyEvent {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String eventCode;
    private String eventName;
    private Long eventTypeId;
    private String eventLevel;
    private String description;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private String locationDesc;
    private LocalDateTime happenedAt;
    private Long reporterId;
    private String reporterName;
    private LocalDateTime reportedAt;
    private String status;
    private LocalDateTime clearedAt;
    private String clearedReason;
    private LocalDateTime closedAt;
    private Long closedBy;
    private String closedResult;
    private Long planId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
