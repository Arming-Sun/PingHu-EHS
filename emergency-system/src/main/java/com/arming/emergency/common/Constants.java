package com.arming.emergency.common;

/**
 * 业务常量（状态与枚举文案对齐 PRD / 技术规格）
 */
public final class Constants {

    private Constants() {
    }

    /** Redis Token 前缀 */
    public static final String TOKEN_PREFIX = "emergency:token:";

    /** 事件状态 */
    public static final String EVENT_PENDING = "待处理";
    public static final String EVENT_RESPONDING = "响应中";
    public static final String EVENT_CLEARED = "已消警";
    public static final String EVENT_CLOSED = "已关闭";

    /** 消警原因 */
    public static final String CLEAR_FALSE_ALARM = "误报";
    public static final String CLEAR_TEST = "测试";
    public static final String CLEAR_RESOLVED = "已排除";

    /** 预案任务（有序任务链中尚未下发的前置任务为未下发） */
    public static final String TASK_PENDING = "待处置";
    public static final String TASK_DONE = "已处置";
    public static final String TASK_NOT_DISPATCHED = "未下发";

    /** 值班状态 */
    public static final String DUTY_WAIT = "待值班";
    public static final String DUTY_ACTIVE = "值班中";
    public static final String DUTY_END = "已结束";
}
