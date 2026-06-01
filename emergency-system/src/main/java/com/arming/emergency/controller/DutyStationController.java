package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.DutyStation;
import com.arming.emergency.service.DutyStationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/duty-station")
@RequiredArgsConstructor
public class DutyStationController {

    private final DutyStationService dutyStationService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(dutyStationService.page(pageNum, pageSize, keyword));
    }

    @PostMapping
    public Result<DutyStation> create(@RequestBody DutyStation body) {
        return Result.ok(dutyStationService.create(body));
    }

    @PutMapping("/{id}")
    public Result<DutyStation> update(@PathVariable Long id, @RequestBody DutyStation body) {
        return Result.ok(dutyStationService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        dutyStationService.delete(id);
        return Result.ok(null);
    }
}
