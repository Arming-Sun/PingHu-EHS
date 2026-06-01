package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("station_equipment")
public class StationEquipment {

    @TableId(type = IdType.AUTO)
    private Long id;
    private Long stationId;
    private String equipmentName;
    private Integer quantity;
    private String status;
    private LocalDateTime createdAt;
}
