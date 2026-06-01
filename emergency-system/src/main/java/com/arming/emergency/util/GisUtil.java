package com.arming.emergency.util;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

/**
 * 高德地图 REST 调用（地理编码 / 逆地理编码）。
 * 地址等参数使用 URLEncoder 编码后再拼 URL，避免中文或特殊字符导致请求失败。
 * <p>
 * 与 {@link com.arming.emergency.controller.MapController} 约定：
 * {@link #geocode(String)}、{@link #regeo(String)} 均返回高德原始 JSON 字符串（非数组）。
 * 另提供 {@link #regeo(String, String)} 重载，便于经度纬度分开传入。
 */
@Component
public class GisUtil {

    private static final String GEOCODE_URL = "https://restapi.amap.com/v3/geocode/geo";
    private static final String REGEO_URL = "https://restapi.amap.com/v3/geocode/regeo";

    @Value("${amap.key:}")
    private String amapKey;

    private final RestTemplate restTemplate = new RestTemplate();

    /**
     * 地理编码：地址 → 经纬度（返回高德原始 JSON 字符串）
     */
    public String geocode(String address) {
        if (!StringUtils.hasText(amapKey)) {
            return "{\"status\":\"0\",\"info\":\"请配置环境变量 AMAP_KEY\"}";
        }
        if (!StringUtils.hasText(address)) {
            return "{\"status\":\"0\",\"info\":\"address不能为空\"}";
        }
        try {
            String encodedAddress = URLEncoder.encode(address, StandardCharsets.UTF_8);
            String url = GEOCODE_URL + "?address=" + encodedAddress + "&key=" + amapKey + "&output=JSON";
            String result = restTemplate.getForObject(url, String.class);
            return result != null ? result : "{\"status\":\"0\",\"info\":\"空响应\"}";
        } catch (Exception e) {
            return "{\"status\":\"0\",\"info\":\"" + escapeJson(e.getMessage()) + "\"}";
        }
    }

    /**
     * 逆地理编码：经纬度 → 地址（location 格式：经度,纬度，与高德文档一致）
     */
    public String regeo(String location) {
        if (!StringUtils.hasText(amapKey)) {
            return "{\"status\":\"0\",\"info\":\"请配置环境变量 AMAP_KEY\"}";
        }
        if (!StringUtils.hasText(location)) {
            return "{\"status\":\"0\",\"info\":\"location不能为空\"}";
        }
        String trimmed = location.trim();
        int comma = trimmed.indexOf(',');
        if (comma <= 0 || comma >= trimmed.length() - 1) {
            return "{\"status\":\"0\",\"info\":\"location格式应为 经度,纬度\"}";
        }
        String lng = trimmed.substring(0, comma).trim();
        String lat = trimmed.substring(comma + 1).trim();
        return regeoInternal(lng, lat);
    }

    /**
     * 逆地理编码：经度、纬度分开传入（与高德 {@code location=lng,lat} 等价）
     */
    public String regeo(String longitude, String latitude) {
        if (!StringUtils.hasText(amapKey)) {
            return "{\"status\":\"0\",\"info\":\"请配置环境变量 AMAP_KEY\"}";
        }
        if (!StringUtils.hasText(longitude) || !StringUtils.hasText(latitude)) {
            return "{\"status\":\"0\",\"info\":\"经纬度不能为空\"}";
        }
        return regeoInternal(longitude.trim(), latitude.trim());
    }

    private String regeoInternal(String lng, String lat) {
        try {
            String url = REGEO_URL + "?location=" + lng + "," + lat + "&key=" + amapKey + "&output=JSON";
            String result = restTemplate.getForObject(url, String.class);
            return result != null ? result : "{\"status\":\"0\",\"info\":\"空响应\"}";
        } catch (Exception e) {
            return "{\"status\":\"0\",\"info\":\"" + escapeJson(e.getMessage()) + "\"}";
        }
    }

    private static String escapeJson(String msg) {
        if (msg == null) {
            return "";
        }
        return msg.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
