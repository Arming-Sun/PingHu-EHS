package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("emergency_material")
public class EmergencyMaterial {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String materialCode;
    private String materialName;
    private String materialType;
    private Long stationId;
    private Integer quantity;
    private LocalDate expireDate;
    private String usageDesc;
    private String managerName;
    private String managerPhone;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
