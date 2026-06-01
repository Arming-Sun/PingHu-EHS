package com.arming.emergency.interceptor;

import com.arming.emergency.common.Constants;
import com.arming.emergency.common.Result;
import com.arming.emergency.common.UserContextHolder;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.servlet.HandlerInterceptor;

import java.nio.charset.StandardCharsets;

@Component
@RequiredArgsConstructor
public class AuthInterceptor implements HandlerInterceptor {

    private final StringRedisTemplate stringRedisTemplate;
    private final ObjectMapper objectMapper;

    /**
     * 不校验 Token 的接口（与 WebConfig.excludePathPatterns 保持一致，此处再兜底避免匹配差异导致 401）
     */
    private static boolean isPublicPath(HttpServletRequest request) {
        String path = resolvePath(request);
        if ("/api/auth/login".equals(path)) {
            return true;
        }
        if ("/api/health".equals(path)) {
            return true;
        }
        if ("/api/auth/register".equals(path)) {
            return true;
        }
        return false;
    }

    /**
     * 请求路径（去掉 context-path、去掉查询串、去掉末尾 /），与浏览器地址栏一致
     */
    private static String resolvePath(HttpServletRequest request) {
        String uri = request.getRequestURI();
        String ctx = request.getContextPath();
        if (ctx != null && !ctx.isEmpty() && uri.startsWith(ctx)) {
            uri = uri.substring(ctx.length());
        }
        int q = uri.indexOf('?');
        if (q >= 0) {
            uri = uri.substring(0, q);
        }
        if (uri.length() > 1 && uri.endsWith("/")) {
            uri = uri.substring(0, uri.length() - 1);
        }
        return uri.isEmpty() ? "/" : uri;
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            return true;
        }
        if (isPublicPath(request)) {
            return true;
        }
        String auth = request.getHeader("Authorization");
        if (!StringUtils.hasText(auth)) {
            writeUnauthorized(response, "未登录");
            return false;
        }
        String token = auth.trim();
        if (token.startsWith("Token ")) {
            token = token.substring(6).trim();
        } else if (token.startsWith("Bearer ")) {
            token = token.substring(7).trim();
        }
        if (!StringUtils.hasText(token)) {
            writeUnauthorized(response, "Token 无效");
            return false;
        }
        String key = Constants.TOKEN_PREFIX + token;
        String userIdStr = stringRedisTemplate.opsForValue().get(key);
        if (!StringUtils.hasText(userIdStr)) {
            writeUnauthorized(response, "登录已过期");
            return false;
        }
        try {
            UserContextHolder.setUserId(Long.parseLong(userIdStr));
        } catch (NumberFormatException e) {
            writeUnauthorized(response, "Token 无效");
            return false;
        }
        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        UserContextHolder.clear();
    }

    private void writeUnauthorized(HttpServletResponse response, String msg) throws Exception {
        response.setStatus(401);
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        response.setContentType("application/json;charset=UTF-8");
        response.getWriter().write(objectMapper.writeValueAsString(Result.unauthorized(msg)));
    }
}
