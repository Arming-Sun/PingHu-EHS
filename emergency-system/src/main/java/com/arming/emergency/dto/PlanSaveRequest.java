package com.arming.emergency.dto;

import com.arming.emergency.entity.EmergencyPlan;
import com.arming.emergency.entity.PlanTask;
import lombok.Data;

import java.util.List;

@Data
public class PlanSaveRequest {

    private EmergencyPlan plan;
    private List<PlanTask> tasks;
}
