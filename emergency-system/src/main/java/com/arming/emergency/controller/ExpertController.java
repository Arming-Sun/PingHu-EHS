package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.EmergencyExpert;
import com.arming.emergency.service.ExpertService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/expert")
@RequiredArgsConstructor
public class ExpertController {

    private final ExpertService expertService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(expertService.page(pageNum, pageSize, keyword));
    }

    @PostMapping
    public Result<EmergencyExpert> create(@RequestBody EmergencyExpert body) {
        return Result.ok(expertService.create(body));
    }

    @PutMapping("/{id}")
    public Result<EmergencyExpert> update(@PathVariable Long id, @RequestBody EmergencyExpert body) {
        return Result.ok(expertService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        expertService.delete(id);
        return Result.ok(null);
    }
}
