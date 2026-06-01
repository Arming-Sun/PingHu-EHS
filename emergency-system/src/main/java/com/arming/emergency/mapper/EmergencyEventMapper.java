package com.arming.emergency.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.arming.emergency.entity.EmergencyEvent;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface EmergencyEventMapper extends BaseMapper<EmergencyEvent> {
}
