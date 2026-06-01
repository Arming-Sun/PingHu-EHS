package com.arming.emergency.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CheckinRequest {

    @NotNull(message = "人员不能为空")
    private Long personId;

    private String personName;
}
