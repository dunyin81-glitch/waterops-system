import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Droplets, UserPlus, User as UserIcon, Lock, Eye, EyeOff, AlertCircle, Briefcase, Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('技术员');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username || !name || !password || !confirmPassword) {
      setError('请填写所有必填字段');
      return;
    }

    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    if (password.length < 6) {
      setError('密码长度至少为 6 位');
      return;
    }

    const success = register({
      username,
      name,
      role,
      password,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
    });

    if (success) {
      navigate('/login');
    } else {
      setError('用户名已存在');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md space-y-10"
      >
        {/* Logo Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-fixed text-primary shadow-lg shadow-primary/10">
            <Droplets size={32} fill="currentColor" />
          </div>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold font-headline tracking-tight text-primary">
              创建新账号
            </h1>
            <p className="text-on-surface-variant font-medium text-sm">
              加入 WaterOps 智慧水务管理团队
            </p>
          </div>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">用户名</label>
              <div className="relative">
                <UserIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 bg-surface-container-high border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                  placeholder="用于登录的唯一标识"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">真实姓名</label>
              <div className="relative">
                <UserIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 bg-surface-container-high border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                  placeholder="请输入您的姓名"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">职位角色</label>
              <div className="relative">
                <Briefcase size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                <select 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full h-12 pl-12 pr-4 bg-surface-container-high border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-sm appearance-none"
                >
                  <option>技术员</option>
                  <option>工程师</option>
                  <option>管理员</option>
                  <option>调度员</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">密码</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-12 pl-10 pr-4 bg-surface-container-high border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                    placeholder="密码"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">确认密码</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full h-12 pl-10 pr-4 bg-surface-container-high border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                    placeholder="确认"
                  />
                </div>
              </div>
            </div>
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              className="text-xs font-bold text-primary flex items-center gap-1 px-1"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              {showPassword ? '隐藏密码' : '显示密码'}
            </button>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 p-3 bg-error-container text-on-error-container rounded-xl text-xs font-medium"
            >
              <AlertCircle size={16} />
              <span>{error}</span>
            </motion.div>
          )}

          <button 
            type="submit"
            className="w-full h-14 bg-primary text-on-primary rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform"
          >
            <UserPlus size={20} />
            <span>注册并登录</span>
          </button>

          <div className="text-center">
            <p className="text-sm text-on-surface-variant font-medium">
              已有账号？{' '}
              <Link to="/login" className="text-primary font-bold hover:underline">
                返回登录
              </Link>
            </p>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-outline font-medium">
          注册即表示您同意我们的服务条款和隐私政策
        </p>
      </motion.div>
    </div>
  );
}
