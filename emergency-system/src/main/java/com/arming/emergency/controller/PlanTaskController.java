package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.service.PlanTaskService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/plan/task")
@RequiredArgsConstructor
public class PlanTaskController {

    private final PlanTaskService planTaskService;

    /**
     * 完成任务：有序任务自动下发下一项；无序任务返回无序任务是否全部完成及预案是否全部完成。
     */
    @PostMapping("/{id}/complete")
    public Result<Map<String, Object>> complete(@PathVariable("id") Long taskId) {
        return Result.ok(planTaskService.completeTask(taskId));
    }
}
