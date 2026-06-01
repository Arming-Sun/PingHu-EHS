package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.EmergencyMaterial;
import com.arming.emergency.service.MaterialService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/material")
@RequiredArgsConstructor
public class MaterialController {

    private final MaterialService materialService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long stationId) {
        return Result.ok(materialService.page(pageNum, pageSize, keyword, stationId));
    }

    @PostMapping
    public Result<EmergencyMaterial> create(@RequestBody EmergencyMaterial body) {
        return Result.ok(materialService.create(body));
    }

    @PutMapping("/{id}")
    public Result<EmergencyMaterial> update(@PathVariable Long id, @RequestBody EmergencyMaterial body) {
        return Result.ok(materialService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        materialService.delete(id);
        return Result.ok(null);
    }
}
