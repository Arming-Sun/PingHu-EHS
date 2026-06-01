package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.service.MapAggregationService;
import com.arming.emergency.util.GisUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/map")
@RequiredArgsConstructor
public class MapController {

    private final GisUtil gisUtil;
    private final MapAggregationService mapAggregationService;

    /**
     * 地理编码
     */
    @GetMapping("/geocode")
    public Result<Map<String, Object>> geocode(@RequestParam String address) {
        String raw = gisUtil.geocode(address);
        Map<String, Object> data = new HashMap<>();
        data.put("raw", raw);
        return Result.ok(data);
    }

    /**
     * 逆地理编码
     */
    @GetMapping("/regeo")
    public Result<Map<String, Object>> regeo(@RequestParam String location) {
        String raw = gisUtil.regeo(location);
        Map<String, Object> data = new HashMap<>();
        data.put("raw", raw);
        return Result.ok(data);
    }

    /**
     * 地图标注点聚合
     */
    @GetMapping("/markers")
    public Result<List<Map<String, Object>>> markers() {
        return Result.ok(mapAggregationService.markers());
    }
}
