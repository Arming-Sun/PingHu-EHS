package com.arming.emergency.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.arming.emergency.entity.EmergencyPerson;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface EmergencyPersonMapper extends BaseMapper<EmergencyPerson> {
}
