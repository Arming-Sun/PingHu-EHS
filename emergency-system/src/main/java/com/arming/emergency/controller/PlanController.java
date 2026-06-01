package com.arming.emergency.controller;

import com.arming.emergency.common.BusinessException;
import com.arming.emergency.common.Result;
import com.arming.emergency.dto.PlanSaveRequest;
import com.arming.emergency.entity.EmergencyPlan;
import com.arming.emergency.entity.PlanReview;
import com.arming.emergency.service.PlanService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/plan")
@RequiredArgsConstructor
public class PlanController {

    private final PlanService planService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status) {
        return Result.ok(planService.page(pageNum, pageSize, keyword, status));
    }

    @PostMapping
    public Result<EmergencyPlan> create(@RequestBody PlanSaveRequest req) {
        if (req == null || req.getPlan() == null) {
            throw new BusinessException("预案内容不能为空");
        }
        return Result.ok(planService.create(req.getPlan(), req.getTasks()));
    }

    @GetMapping("/{id}")
    public Result<Map<String, Object>> detail(@PathVariable Long id) {
        return Result.ok(planService.detail(id));
    }

    @PutMapping("/{id}")
    public Result<EmergencyPlan> update(@PathVariable Long id, @RequestBody PlanSaveRequest req) {
        if (req == null || req.getPlan() == null) {
            throw new BusinessException("预案内容不能为空");
        }
        return Result.ok(planService.update(id, req.getPlan(), req.getTasks()));
    }

    @PutMapping("/{id}/status")
    public Result<EmergencyPlan> status(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Object st = body != null ? body.get("status") : null;
        if (st == null) {
            throw new BusinessException("status 不能为空");
        }
        return Result.ok(planService.updateStatus(id, st.toString()));
    }

    @PostMapping("/{id}/review")
    public Result<PlanReview> review(@PathVariable Long id, @RequestBody PlanReview review) {
        return Result.ok(planService.review(id, review));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        planService.delete(id);
        return Result.ok(null);
    }
}
