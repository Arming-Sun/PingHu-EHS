package com.arming.emergency.config;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.arming.emergency.entity.SysUser;
import com.arming.emergency.mapper.SysUserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

@Configuration
@RequiredArgsConstructor
public class AdminInitializer {

    private final SysUserMapper sysUserMapper;
    private final PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner seedAdminUser() {
        return args -> {
            Long cnt = sysUserMapper.selectCount(
                    new LambdaQueryWrapper<SysUser>().eq(SysUser::getUsername, "admin"));
            if (cnt != null && cnt > 0) {
                return;
            }
            SysUser admin = new SysUser();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("Arming@2026"));
            admin.setNickname("系统管理员");
            admin.setRole("admin");
            admin.setStatus("正常");
            admin.setCreatedAt(LocalDateTime.now());
            admin.setUpdatedAt(LocalDateTime.now());
            sysUserMapper.insert(admin);
        };
    }
}
