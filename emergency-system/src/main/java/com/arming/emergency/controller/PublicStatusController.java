package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 根路径与存活探测：便于浏览器、负载均衡判断服务已启动（本服务为纯 API，无静态首页）。
 */
@RestController
public class PublicStatusController {

    @GetMapping("/")
    public Result<Map<String, Object>> root() {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("service", "emergency-system");
        data.put("message", "服务已启动；请使用 /api 下接口，例如 POST /api/auth/login");
        data.put("health", "GET /api/health");
        return Result.ok(data);
    }

    @GetMapping("/api/health")
    public Result<Map<String, String>> health() {
        return Result.ok(Map.of("status", "UP"));
    }
}
