package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.EventType;
import com.arming.emergency.service.EventTypeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/event-type")
@RequiredArgsConstructor
public class EventTypeController {

    private final EventTypeService eventTypeService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "100") int pageSize,
            @RequestParam(required = false) String status) {
        return Result.ok(eventTypeService.page(pageNum, pageSize, status));
    }

    @PostMapping
    public Result<EventType> create(@RequestBody EventType body) {
        return Result.ok(eventTypeService.create(body));
    }

    @PutMapping("/{id}")
    public Result<EventType> update(@PathVariable Long id, @RequestBody EventType body) {
        return Result.ok(eventTypeService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        eventTypeService.delete(id);
        return Result.ok(null);
    }
}
