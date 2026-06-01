package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@TableName("material_station")
public class MaterialStation {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String stationName;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private String managerName;
    private String managerPhone;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
