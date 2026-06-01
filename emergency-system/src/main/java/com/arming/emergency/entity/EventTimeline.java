package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("event_timeline")
public class EventTimeline {

    @TableId(type = IdType.AUTO)
    private Long id;
    private Long eventId;
    private String nodeType;
    private String nodeName;
    private Long taskId;
    private Long operatorId;
    private String operatorName;
    private String operationDesc;
    private String status;
    private LocalDateTime operatedAt;
    private LocalDateTime createdAt;
}
