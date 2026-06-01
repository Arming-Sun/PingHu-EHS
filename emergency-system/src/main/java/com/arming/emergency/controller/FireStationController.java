package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.FireStation;
import com.arming.emergency.entity.StationEquipment;
import com.arming.emergency.service.FireStationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/fire-station")
@RequiredArgsConstructor
public class FireStationController {

    private final FireStationService fireStationService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(fireStationService.page(pageNum, pageSize, keyword));
    }

    @PostMapping
    public Result<FireStation> create(@RequestBody FireStation body) {
        return Result.ok(fireStationService.create(body));
    }

    @PutMapping("/{id}")
    public Result<FireStation> update(@PathVariable Long id, @RequestBody FireStation body) {
        return Result.ok(fireStationService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        fireStationService.delete(id);
        return Result.ok(null);
    }

    @PostMapping("/{id}/equipment")
    public Result<StationEquipment> addEquipment(@PathVariable Long id, @RequestBody StationEquipment body) {
        return Result.ok(fireStationService.addEquipment(id, body));
    }

    @PutMapping("/equipment/{equipmentId}")
    public Result<StationEquipment> updateEquipment(@PathVariable Long equipmentId, @RequestBody StationEquipment body) {
        return Result.ok(fireStationService.updateEquipment(equipmentId, body));
    }

    @DeleteMapping("/equipment/{equipmentId}")
    public Result<Void> deleteEquipment(@PathVariable Long equipmentId) {
        fireStationService.deleteEquipment(equipmentId);
        return Result.ok(null);
    }
}
