package com.arming.emergency.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@TableName("emergency_expert")
public class EmergencyExpert {

    @TableId(type = IdType.AUTO)
    private Long id;
    private String expertName;
    private String phone;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private String education;
    private String profession;
    private String certName;
    private String certAttachment;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
