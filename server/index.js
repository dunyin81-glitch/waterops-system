import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_KEY';
const supabase = createClient(supabaseUrl, supabaseKey);

// --- API Endpoints ---

// Get Dashboard Aggregated Data
app.get('/api/dashboard', async (req, res) => {
  try {
    const { data: activities, error: activitiesErr } = await supabase
      .from('activity_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5);

    if (activitiesErr) throw activitiesErr;

    const { data: tasks, error: tasksErr } = await supabase
      .from('maintenance_tasks')
      .select('*')
      .in('status', ['进行中', '待处理']);

    if (tasksErr) throw tasksErr;

    const stats = [
      { 
        label: '今日维修', 
        value: tasks.length.toString(), 
        status: '进行中', 
        icon: 'Wrench', 
        color: 'text-primary',
        bg: 'bg-surface-container-lowest',
        hoverBg: 'hover:bg-primary hover:text-on-primary'
      },
      { 
        label: '待处理款项', 
        value: '¥0.0k', // This would ideally be an aggregate query
        status: '待支付', 
        icon: 'CreditCard', 
        color: 'text-tertiary',
        bg: 'bg-surface-container-lowest',
        statusBg: 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
      },
      { 
        label: '团队活跃度', 
        value: '活跃', 
        status: 'Team', 
        icon: 'Users', 
        color: 'text-primary-container',
        bg: 'bg-surface-container-lowest',
        avatars: true
      },
    ];

    res.json({ stats, activities });
  } catch (err) {
    console.error('Error fetching dashboard data:', err);
    res.status(500).json({ error: err.message });
  }
});

// Get Tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('maintenance_tasks')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create Task
app.post('/api/tasks', async (req, res) => {
  try {
    const { title, type, description, assignee } = req.body;
    // Auto-generate code for demo
    const code = '#WP-' + Math.floor(1000 + Math.random() * 9000);
    const location = '默认位置';
    const time = new Date().toLocaleString();
    
    const newTask = {
      title: title || '未命名任务',
      code,
      location,
      time,
      status: '待处理',
      type: type || '其他',
      description,
      assignee
    };

    const { data, error } = await supabase
      .from('maintenance_tasks')
      .insert([newTask])
      .select();

    if (error) throw error;

    // Also insert activity log
    await supabase.from('activity_logs').insert([{
      title: `维修单 ${code} - 新建`,
      subtitle: `${location} • 刚刚`,
      status: '请求',
      type: 'maintenance'
    }]);

    res.status(201).json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Payments
app.get('/api/payments', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('payment_records')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create Payment
app.post('/api/payments', async (req, res) => {
  try {
    const { name, initials, region, amount, method } = req.body;
    const date = new Date().toLocaleString();

    const newPayment = {
      name,
      initials,
      region,
      date,
      amount,
      method
    };

    const { data, error } = await supabase
      .from('payment_records')
      .insert([newPayment])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
