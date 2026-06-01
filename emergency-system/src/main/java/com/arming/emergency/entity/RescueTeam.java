package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@TableName("rescue_team")
public class RescueTeam {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String teamName;
    private String teamType;
    private Long leaderId;
    private String leaderName;
    private String leaderPhone;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private Integer teamSize;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
