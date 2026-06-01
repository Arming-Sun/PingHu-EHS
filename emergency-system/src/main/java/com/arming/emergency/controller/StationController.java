package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.MaterialStation;
import com.arming.emergency.service.StationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/station")
@RequiredArgsConstructor
public class StationController {

    private final StationService stationService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(stationService.page(pageNum, pageSize, keyword));
    }

    @PostMapping
    public Result<MaterialStation> create(@RequestBody MaterialStation body) {
        return Result.ok(stationService.create(body));
    }

    @PutMapping("/{id}")
    public Result<MaterialStation> update(@PathVariable Long id, @RequestBody MaterialStation body) {
        return Result.ok(stationService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        stationService.delete(id);
        return Result.ok(null);
    }
}
