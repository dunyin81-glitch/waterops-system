import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Droplets, LogIn, ChevronRight, User as UserIcon, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export default function Login() {
  const { loginWithCredentials, allUsers } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'credentials' | 'quick'>('credentials');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!username || !password) {
      setError('请输入用户名和密码');
      return;
    }

    const success = loginWithCredentials(username, password);
    if (success) {
      navigate('/');
    } else {
      setError('用户名或密码错误');
    }
  };

  const handleQuickLogin = (id: string) => {
    const user = allUsers.find(u => u.id === id);
    if (user && user.username && user.password) {
      loginWithCredentials(user.username, user.password);
      navigate('/');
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
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-primary-fixed text-primary shadow-lg shadow-primary/10">
            <Droplets size={40} fill="currentColor" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">
              WaterOps
            </h1>
            <p className="text-on-surface-variant font-medium">
              智慧水务管理平台
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-surface-container-low rounded-2xl">
          <button 
            onClick={() => setMode('credentials')}
            className={cn(
              "flex-1 py-3 rounded-xl text-sm font-bold transition-all",
              mode === 'credentials' ? "bg-surface shadow-sm text-primary" : "text-outline hover:text-on-surface"
            )}
          >
            账号登录
          </button>
          <button 
            onClick={() => setMode('quick')}
            className={cn(
              "flex-1 py-3 rounded-xl text-sm font-bold transition-all",
              mode === 'quick' ? "bg-surface shadow-sm text-primary" : "text-outline hover:text-on-surface"
            )}
          >
            快速切换
          </button>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'credentials' ? (
            <motion.form
              key="credentials"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleLogin}
              className="space-y-6"
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">用户名</label>
                  <div className="relative">
                    <UserIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                    <input 
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full h-14 pl-12 pr-4 bg-surface-container-high border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="请输入用户名"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest px-1">密码</label>
                  <div className="relative">
                    <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full h-14 pl-12 pr-12 bg-surface-container-high border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="请输入密码"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 bg-error-container text-on-error-container rounded-2xl text-sm font-medium"
                >
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </motion.div>
              )}

              <button 
                type="submit"
                className="w-full h-14 bg-primary text-on-primary rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform"
              >
                <LogIn size={20} />
                <span>立即登录</span>
              </button>

              <div className="text-center">
                <p className="text-sm text-on-surface-variant font-medium">
                  还没有账号？{' '}
                  <Link to="/register" className="text-primary font-bold hover:underline">
                    立即注册
                  </Link>
                </p>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="quick"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {allUsers.slice(0, 3).map((user) => (
                <button
                  key={user.id}
                  onClick={() => handleQuickLogin(user.id)}
                  className={cn(
                    "w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 group active:scale-[0.98]",
                    "bg-surface-container-low hover:bg-surface-container-high border-2 border-transparent",
                    "hover:border-primary/20"
                  )}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-fixed shrink-0">
                    <img 
                      src={user.avatar} 
                      alt={user.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow text-left">
                    <p className="font-bold text-on-surface group-hover:text-primary transition-colors">
                      {user.name}
                    </p>
                    <p className="text-xs text-on-surface-variant font-medium">
                      {user.role}
                    </p>
                  </div>
                  <ChevronRight size={20} className="text-outline group-hover:text-primary transition-colors" />
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <p className="text-center text-xs text-outline font-medium">
          © 2026 WaterOps 智慧水务系统 • 版本 2.4.0
        </p>
      </motion.div>
    </div>
  );
}
