package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("plan_task")
public class PlanTask {

    @TableId(type = IdType.AUTO)
    private Long id;
    private Long planId;
    private String taskName;
    private String taskDesc;
    private Long handlerId;
    private String handlerName;
    private Integer taskOrder;
    private Boolean isSequential;
    private String taskStatus;
    private LocalDateTime completedAt;
    private LocalDateTime createdAt;
}
