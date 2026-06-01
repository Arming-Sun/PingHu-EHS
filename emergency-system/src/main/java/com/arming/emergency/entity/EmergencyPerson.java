package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@TableName("emergency_person")
public class EmergencyPerson {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String personName;
    private String phone;
    private String roleName;
    private String dutyDesc;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
