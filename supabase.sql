-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Maintenance Tasks Table
CREATE TABLE maintenance_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    code TEXT NOT NULL,
    location TEXT NOT NULL,
    time TEXT NOT NULL,
    status TEXT NOT NULL,
    type TEXT NOT NULL,
    description TEXT,
    assignee TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payment Records Table
CREATE TABLE payment_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    initials TEXT NOT NULL,
    region TEXT NOT NULL,
    date TEXT NOT NULL,
    amount NUMERIC NOT NULL,
    method TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activity Logs Table
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    time TEXT NOT NULL,
    status TEXT NOT NULL,
    type TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Sample Data
INSERT INTO maintenance_tasks (id, title, code, location, time, status, type) VALUES
('11111111-1111-1111-1111-111111111111', '主管线爆管', '#WP-8829', '橡树岭，4B区', '2023年10月24日 • 08:30 AM', '处理中', 'pipe'),
('22222222-2222-2222-2222-222222222222', '数字水表升级', '#WP-9012', '枫叶街 142号', '2023年10月25日 • 10:00 AM', '待处理', 'meter'),
('33333333-3333-3333-3333-333333333333', '04号泵站维护', '#WP-8755', '西水库设施', '2023年10月23日 • 02:15 PM', '已完成', 'pump');

INSERT INTO activity_logs (id, title, subtitle, time, status, type) VALUES
('44444444-4444-4444-4444-444444444444', '维修单 #1023 - 已完成', '04 号泵站 • 2小时前', '已完成', 'completed', 'maintenance'),
('55555555-5555-5555-5555-555555555555', '缴费单 #894 - ¥150.00', '居民用水服务 • 4小时前', '处理中', 'pending', 'payment'),
('66666666-6666-6666-6666-666666666666', '维护单 #1024 - 正在进行', '城北水库 • 5小时前', '进行中', 'in-progress', 'maintenance');
