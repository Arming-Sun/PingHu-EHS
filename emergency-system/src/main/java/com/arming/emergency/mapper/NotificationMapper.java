package com.arming.emergency.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.arming.emergency.entity.Notification;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface NotificationMapper extends BaseMapper<Notification> {
}
