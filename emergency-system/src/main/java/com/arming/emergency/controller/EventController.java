package com.arming.emergency.controller;

import com.arming.emergency.common.BusinessException;
import com.arming.emergency.common.Result;
import com.arming.emergency.entity.EmergencyEvent;
import com.arming.emergency.entity.EventTimeline;
import com.arming.emergency.service.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/event")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status) {
        return Result.ok(eventService.page(pageNum, pageSize, keyword, status));
    }

    @PostMapping
    public Result<EmergencyEvent> create(@RequestBody EmergencyEvent body) {
        return Result.ok(eventService.create(body));
    }

    @GetMapping("/{id}")
    public Result<EmergencyEvent> detail(@PathVariable Long id) {
        return Result.ok(eventService.getById(id));
    }

    @PutMapping("/{id}/response")
    public Result<EmergencyEvent> respond(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        Object pid = body == null ? null : body.get("planId");
        if (pid == null) {
            throw new BusinessException("planId 不能为空");
        }
        Long planId = Long.valueOf(pid.toString());
        return Result.ok(eventService.respond(id, planId));
    }

    @PutMapping("/{id}/clear")
    public Result<EmergencyEvent> clear(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        String reason = body != null && body.get("clearedReason") != null ? body.get("clearedReason").toString() : null;
        return Result.ok(eventService.clear(id, reason));
    }

    @PutMapping("/{id}/close")
    public Result<EmergencyEvent> close(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        String result = body != null && body.get("closedResult") != null ? body.get("closedResult").toString() : null;
        return Result.ok(eventService.close(id, result));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        eventService.delete(id);
        return Result.ok(null);
    }

    @GetMapping("/{id}/timeline")
    public Result<List<EventTimeline>> timeline(@PathVariable Long id) {
        return Result.ok(eventService.timeline(id));
    }
}
