package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.Notification;
import com.arming.emergency.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/notification")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "20") int pageSize,
            @RequestParam(required = false) Boolean unreadOnly) {
        return Result.ok(notificationService.page(pageNum, pageSize, unreadOnly));
    }

    @PutMapping("/{id}/read")
    public Result<Notification> markRead(@PathVariable Long id) {
        return Result.ok(notificationService.markRead(id));
    }

    @PutMapping("/read-all")
    public Result<Integer> markAllRead() {
        return Result.ok(notificationService.markAllRead());
    }
}
