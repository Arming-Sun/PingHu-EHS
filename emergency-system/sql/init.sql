-- 应急管理系统 PostgreSQL 初始化脚本（对齐后端技术规格文档，列名规范为英文）
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS sys_user (
    id              BIGSERIAL PRIMARY KEY,
    username        VARCHAR(50) UNIQUE NOT NULL,
    password        VARCHAR(200) NOT NULL,
    nickname        VARCHAR(50),
    phone           VARCHAR(20),
    role            VARCHAR(20) DEFAULT 'user',
    status          VARCHAR(20) DEFAULT '正常',
    token           VARCHAR(200),
    token_expire_at TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS event_type (
    id              BIGSERIAL PRIMARY KEY,
    type_code       VARCHAR(20),
    type_name       VARCHAR(50) NOT NULL,
    sort_order      INT DEFAULT 0,
    status          VARCHAR(20) DEFAULT '启用',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS emergency_plan (
    id              BIGSERIAL PRIMARY KEY,
    plan_code       VARCHAR(50) UNIQUE NOT NULL,
    plan_name       VARCHAR(100) NOT NULL,
    plan_type       VARCHAR(50) NOT NULL,
    description     TEXT,
    responsible_id  BIGINT,
    responsible_name VARCHAR(50),
    status          VARCHAR(20) DEFAULT '启用',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS emergency_event (
    id              BIGSERIAL PRIMARY KEY,
    event_code      VARCHAR(50) UNIQUE NOT NULL,
    event_name      VARCHAR(100) NOT NULL,
    event_type_id   BIGINT,
    event_level     VARCHAR(20),
    description     TEXT,
    latitude        DECIMAL(10,6),
    longitude       DECIMAL(10,6),
    location_desc   VARCHAR(200),
    happened_at      TIMESTAMP,
    reporter_id     BIGINT,
    reporter_name   VARCHAR(50),
    reported_at     TIMESTAMP,
    status          VARCHAR(20),
    cleared_at      TIMESTAMP,
    cleared_reason  VARCHAR(50),
    closed_at       TIMESTAMP,
    closed_by       BIGINT,
    closed_result   TEXT,
    plan_id         BIGINT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS plan_task (
    id              BIGSERIAL PRIMARY KEY,
    plan_id         BIGINT NOT NULL,
    task_name       VARCHAR(100) NOT NULL,
    task_desc       TEXT,
    handler_id      BIGINT,
    handler_name    VARCHAR(50),
    task_order      INT,
    is_sequential   BOOLEAN DEFAULT FALSE,
    task_status     VARCHAR(20) DEFAULT '待处置',
    completed_at    TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS plan_review (
    id              BIGSERIAL PRIMARY KEY,
    plan_id         BIGINT NOT NULL,
    reviewer_ids    TEXT,
    reviewer_names  TEXT,
    review_at       TIMESTAMP,
    review_purpose  TEXT,
    review_decision TEXT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS material_station (
    id              BIGSERIAL PRIMARY KEY,
    station_name    VARCHAR(100) NOT NULL,
    latitude        DECIMAL(10,6),
    longitude       DECIMAL(10,6),
    manager_name    VARCHAR(50),
    manager_phone   VARCHAR(20),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS emergency_material (
    id              BIGSERIAL PRIMARY KEY,
    material_code   VARCHAR(50) UNIQUE NOT NULL,
    material_name   VARCHAR(100) NOT NULL,
    material_type   VARCHAR(50),
    station_id      BIGINT,
    quantity        INT,
    expire_date     DATE,
    usage_desc      TEXT,
    manager_name    VARCHAR(50),
    manager_phone   VARCHAR(20),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (material_name, station_id)
);

CREATE TABLE IF NOT EXISTS emergency_person (
    id              BIGSERIAL PRIMARY KEY,
    person_name     VARCHAR(50) NOT NULL,
    phone           VARCHAR(20) NOT NULL,
    role_name       VARCHAR(50),
    duty_desc       TEXT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (person_name, phone)
);

CREATE TABLE IF NOT EXISTS rescue_team (
    id              BIGSERIAL PRIMARY KEY,
    team_name       VARCHAR(100) NOT NULL,
    team_type       VARCHAR(50),
    leader_id       BIGINT,
    leader_name     VARCHAR(50),
    leader_phone    VARCHAR(20),
    latitude        DECIMAL(10,6),
    longitude       DECIMAL(10,6),
    team_size       INT DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS team_member (
    id              BIGSERIAL PRIMARY KEY,
    team_id         BIGINT NOT NULL,
    member_name     VARCHAR(50) NOT NULL,
    member_phone    VARCHAR(20),
    position        VARCHAR(20),
    duty_desc       TEXT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS emergency_expert (
    id              BIGSERIAL PRIMARY KEY,
    expert_name     VARCHAR(50) NOT NULL,
    phone           VARCHAR(20),
    latitude        DECIMAL(10,6),
    longitude       DECIMAL(10,6),
    education       VARCHAR(20),
    profession      VARCHAR(50),
    cert_name       VARCHAR(100),
    cert_attachment VARCHAR(200),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS fire_station (
    id              BIGSERIAL PRIMARY KEY,
    station_name    VARCHAR(100) NOT NULL,
    latitude        DECIMAL(10,6),
    longitude       DECIMAL(10,6),
    contact_name    VARCHAR(50),
    contact_phone   VARCHAR(20),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS station_equipment (
    id              BIGSERIAL PRIMARY KEY,
    station_id      BIGINT NOT NULL,
    equipment_name  VARCHAR(100) NOT NULL,
    quantity        INT,
    status          VARCHAR(20),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS duty_station (
    id              BIGSERIAL PRIMARY KEY,
    station_name    VARCHAR(100) NOT NULL,
    station_phone   VARCHAR(20),
    latitude        DECIMAL(10,6),
    longitude       DECIMAL(10,6),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS duty_shift (
    id              BIGSERIAL PRIMARY KEY,
    shift_name      VARCHAR(50) NOT NULL,
    shift_type      VARCHAR(20),
    shift_period    VARCHAR(50),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS duty_group (
    id              BIGSERIAL PRIMARY KEY,
    group_name      VARCHAR(100) NOT NULL,
    station_id      BIGINT,
    station_phone   VARCHAR(20),
    shift_id        BIGINT,
    leader_id       BIGINT,
    leader_name     VARCHAR(50),
    group_size      INT DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS group_member (
    id              BIGSERIAL PRIMARY KEY,
    group_id        BIGINT NOT NULL,
    person_id       BIGINT NOT NULL,
    person_name     VARCHAR(50),
    phone           VARCHAR(20),
    role_type       VARCHAR(20),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS duty_schedule (
    id              BIGSERIAL PRIMARY KEY,
    group_id        BIGINT NOT NULL,
    group_name      VARCHAR(100),
    leader_name     VARCHAR(50),
    leader_phone    VARCHAR(20),
    shift_name      VARCHAR(50),
    shift_type      VARCHAR(20),
    shift_period    VARCHAR(50),
    duty_date       DATE,
    status          VARCHAR(20) DEFAULT '待值班',
    checkin_count   INT DEFAULT 0,
    total_count     INT DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS duty_checkin (
    id              BIGSERIAL PRIMARY KEY,
    schedule_id     BIGINT NOT NULL,
    person_id       BIGINT NOT NULL,
    person_name     VARCHAR(50),
    checkin_at      TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS event_timeline (
    id              BIGSERIAL PRIMARY KEY,
    event_id        BIGINT NOT NULL,
    node_type       VARCHAR(50),
    node_name       VARCHAR(100),
    task_id         BIGINT,
    operator_id     BIGINT,
    operator_name   VARCHAR(50),
    operation_desc  TEXT,
    status          VARCHAR(20),
    operated_at     TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notification (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(200) NOT NULL,
    content         TEXT,
    target_type     VARCHAR(20),
    target_id       BIGINT,
    is_read         BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 初始事件类型（重复执行脚本时请跳过或先清空 event_type）
INSERT INTO event_type (type_code, type_name, sort_order, status)
SELECT v.type_code, v.type_name, v.sort_order, v.status
FROM (
    VALUES
        ('FIRE', '火灾', 1, '启用'),
        ('CHEMICAL', '化学气体泄露', 2, '启用'),
        ('EXPLOSION', '爆炸', 3, '启用'),
        ('EQUIPMENT', '设备故障', 4, '启用'),
        ('OPERATION', '作业事故', 5, '启用')
) AS v(type_code, type_name, sort_order, status)
WHERE NOT EXISTS (SELECT 1 FROM event_type t WHERE t.type_name = v.type_name);
