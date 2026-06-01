package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("plan_review")
public class PlanReview {

    @TableId(type = IdType.AUTO)
    private Long id;
    private Long planId;
    private String reviewerIds;
    private String reviewerNames;
    private LocalDateTime reviewAt;
    private String reviewPurpose;
    private String reviewDecision;
    private LocalDateTime createdAt;
}
