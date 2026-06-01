package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.DutyShift;
import com.arming.emergency.service.DutyShiftService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/duty-shift")
@RequiredArgsConstructor
public class DutyShiftController {

    private final DutyShiftService dutyShiftService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "50") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(dutyShiftService.page(pageNum, pageSize, keyword));
    }

    @PostMapping
    public Result<DutyShift> create(@RequestBody DutyShift body) {
        return Result.ok(dutyShiftService.create(body));
    }

    @PutMapping("/{id}")
    public Result<DutyShift> update(@PathVariable Long id, @RequestBody DutyShift body) {
        return Result.ok(dutyShiftService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        dutyShiftService.delete(id);
        return Result.ok(null);
    }
}
