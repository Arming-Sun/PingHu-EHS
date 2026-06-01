package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("emergency_plan")
public class EmergencyPlan {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String planCode;
    private String planName;
    private String planType;
    private String description;
    private Long responsibleId;
    private String responsibleName;
    private String status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
