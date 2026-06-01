package com.arming.emergency.service;

import com.arming.emergency.entity.*;
import com.arming.emergency.mapper.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 聚合地图标注：物资站点、救援队伍、专家、消防站、应急物资（可选）
 */
@Service
@RequiredArgsConstructor
public class MapAggregationService {

    private final MaterialStationMapper materialStationMapper;
    private final RescueTeamMapper rescueTeamMapper;
    private final EmergencyExpertMapper emergencyExpertMapper;
    private final FireStationMapper fireStationMapper;
    private final EmergencyMaterialMapper emergencyMaterialMapper;

    public List<Map<String, Object>> markers() {
        List<Map<String, Object>> list = new ArrayList<>();
        for (MaterialStation s : materialStationMapper.selectList(null)) {
            if (s.getLatitude() != null && s.getLongitude() != null) {
                list.add(point("material_station", s.getId(), s.getStationName(), s.getLatitude(), s.getLongitude()));
            }
        }
        for (RescueTeam t : rescueTeamMapper.selectList(null)) {
            if (t.getLatitude() != null && t.getLongitude() != null) {
                list.add(point("rescue_team", t.getId(), t.getTeamName(), t.getLatitude(), t.getLongitude()));
            }
        }
        for (EmergencyExpert e : emergencyExpertMapper.selectList(null)) {
            if (e.getLatitude() != null && e.getLongitude() != null) {
                list.add(point("expert", e.getId(), e.getExpertName(), e.getLatitude(), e.getLongitude()));
            }
        }
        for (FireStation f : fireStationMapper.selectList(null)) {
            if (f.getLatitude() != null && f.getLongitude() != null) {
                list.add(point("fire_station", f.getId(), f.getStationName(), f.getLatitude(), f.getLongitude()));
            }
        }
        for (EmergencyMaterial m : emergencyMaterialMapper.selectList(null)) {
            if (m.getStationId() != null) {
                MaterialStation st = materialStationMapper.selectById(m.getStationId());
                if (st != null && st.getLatitude() != null && st.getLongitude() != null) {
                    Map<String, Object> row = point("material", m.getId(), m.getMaterialName(), st.getLatitude(), st.getLongitude());
                    row.put("stationId", m.getStationId());
                    list.add(row);
                }
            }
        }
        return list;
    }

    private static Map<String, Object> point(String type, Long id, String title,
                                             java.math.BigDecimal lat, java.math.BigDecimal lng) {
        Map<String, Object> m = new HashMap<>();
        m.put("type", type);
        m.put("id", id);
        m.put("title", title);
        m.put("latitude", lat);
        m.put("longitude", lng);
        return m;
    }
}
