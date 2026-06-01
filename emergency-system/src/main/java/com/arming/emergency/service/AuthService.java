package com.arming.emergency.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.arming.emergency.common.BusinessException;
import com.arming.emergency.common.Constants;
import com.arming.emergency.entity.SysUser;
import com.arming.emergency.mapper.SysUserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final SysUserMapper sysUserMapper;
    private final PasswordEncoder passwordEncoder;
    private final StringRedisTemplate stringRedisTemplate;

    @Value("${jwt.expire-seconds:604800}")
    private long jwtExpireSeconds;

    /**
     * 登录：校验用户名密码，签发 Token 写入 Redis
     */
    public Map<String, Object> login(String username, String password) {
        SysUser user = sysUserMapper.selectOne(
                new LambdaQueryWrapper<SysUser>().eq(SysUser::getUsername, username));
        if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
            throw new BusinessException("用户名或密码错误");
        }
        if (!"正常".equals(user.getStatus())) {
            throw new BusinessException("账号已禁用");
        }
        String token = UUID.randomUUID().toString().replace("-", "");
        String key = Constants.TOKEN_PREFIX + token;
        stringRedisTemplate.opsForValue().set(key, String.valueOf(user.getId()), jwtExpireSeconds, TimeUnit.SECONDS);

        LocalDateTime exp = LocalDateTime.now().plusSeconds(jwtExpireSeconds);
        user.setToken(token);
        user.setTokenExpireAt(exp);
        user.setUpdatedAt(LocalDateTime.now());
        sysUserMapper.updateById(user);

        Map<String, Object> info = new HashMap<>();
        info.put("id", user.getId());
        info.put("username", user.getUsername());
        info.put("nickname", user.getNickname());
        info.put("role", user.getRole());

        Map<String, Object> data = new HashMap<>();
        data.put("token", token);
        data.put("expiresIn", jwtExpireSeconds);
        data.put("user", info);
        return data;
    }

    /**
     * 登出：删除 Redis 中 Token
     */
    public void logout(String authorizationHeader) {
        String token = resolveToken(authorizationHeader);
        if (!StringUtils.hasText(token)) {
            return;
        }
        stringRedisTemplate.delete(Constants.TOKEN_PREFIX + token);
    }

    private static String resolveToken(String authorizationHeader) {
        if (!StringUtils.hasText(authorizationHeader)) {
            return null;
        }
        String t = authorizationHeader.trim();
        if (t.startsWith("Token ")) {
            return t.substring(6).trim();
        }
        if (t.startsWith("Bearer ")) {
            return t.substring(7).trim();
        }
        return t;
    }
}
