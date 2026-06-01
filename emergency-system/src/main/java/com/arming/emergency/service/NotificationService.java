package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.common.UserContextHolder;
import com.arming.emergency.entity.Notification;
import com.arming.emergency.mapper.NotificationMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationMapper notificationMapper;

    public Map<String, Object> page(int pageNum, int pageSize, Boolean unreadOnly) {
        Page<Notification> page = new Page<>(Math.max(pageNum, 1), Math.max(pageSize, 1));
        LambdaQueryWrapper<Notification> w = new LambdaQueryWrapper<>();
        Long uid = UserContextHolder.getUserId();
        if (uid != null) {
            w.and(q -> q.isNull(Notification::getTargetId).or().eq(Notification::getTargetId, uid));
        }
        if (Boolean.TRUE.equals(unreadOnly)) {
            w.eq(Notification::getReadFlag, false);
        }
        w.orderByDesc(Notification::getCreatedAt);
        notificationMapper.selectPage(page, w);
        Map<String, Object> data = new HashMap<>();
        data.put("list", page.getRecords());
        data.put("total", page.getTotal());
        return data;
    }

    public Notification markRead(Long id) {
        Notification n = notificationMapper.selectById(id);
        if (n == null) {
            throw new BusinessException("通知不存在");
        }
        n.setReadFlag(true);
        notificationMapper.updateById(n);
        return notificationMapper.selectById(id);
    }

    @Transactional(rollbackFor = Exception.class)
    public int markAllRead() {
        return notificationMapper.update(null,
                new LambdaUpdateWrapper<Notification>()
                        .set(Notification::getReadFlag, true)
                        .eq(Notification::getReadFlag, false));
    }
}
