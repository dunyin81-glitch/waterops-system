import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, LayoutDashboard, Wrench, CreditCard, BarChart3, X, LogOut, User as UserIcon, ChevronRight, Settings, HelpCircle, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, switchUser, allUsers } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { path: '/', label: '工作台', icon: LayoutDashboard },
    { path: '/maintenance', label: '运维', icon: Wrench },
    { path: '/payments', label: '缴费', icon: CreditCard },
    { path: '/analytics', label: '统计报表', icon: BarChart3 },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSwitchUser = (id: string) => {
    switchUser(id);
    setIsSidebarOpen(false);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Sidebar Drawer Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[320px] bg-surface-container-low z-[70] shadow-2xl flex flex-col"
            >
              {/* Sidebar Header */}
              <div className="p-8 pb-4 flex items-center justify-between">
                <div className="flex items-center gap-3 text-primary">
                  <div className="w-10 h-10 rounded-2xl bg-primary-fixed flex items-center justify-center">
                    <ShieldCheck size={24} fill="currentColor" />
                  </div>
                  <h2 className="text-xl font-bold font-headline tracking-tight">WaterOps</h2>
                </div>
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-2 hover:bg-surface-container-high rounded-full transition-colors text-outline"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Current User Profile */}
              <div className="px-8 py-6">
                <div className="p-5 bg-surface-container-high rounded-3xl space-y-4 border border-outline-variant/10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary-fixed shrink-0">
                      <img 
                        src={user.avatar} 
                        alt={user.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-lg text-on-surface">{user.name}</p>
                      <p className="text-xs font-semibold text-primary uppercase tracking-wider">{user.role}</p>
                    </div>
                  </div>
                  <div className="h-px bg-outline-variant/20" />
                  <div className="flex items-center justify-between text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                    <span>系统状态</span>
                    <span className="flex items-center gap-1.5 text-primary">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      在线
                    </span>
                  </div>
                </div>
              </div>

              {/* User Switching Section */}
              <div className="px-8 py-4 flex-grow overflow-y-auto space-y-6">
                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] px-1">切换账号</h3>
                  <div className="space-y-2">
                    {allUsers.filter(u => u.id !== user.id).map((u) => (
                      <button
                        key={u.id}
                        onClick={() => handleSwitchUser(u.id)}
                        className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-surface-container-high transition-all group active:scale-95"
                      >
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant shrink-0 grayscale group-hover:grayscale-0 transition-all">
                          <img 
                            src={u.avatar} 
                            alt={u.name} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-grow text-left">
                          <p className="text-sm font-bold text-on-surface-variant group-hover:text-on-surface transition-colors">{u.name}</p>
                          <p className="text-[10px] font-medium text-outline">{u.role}</p>
                        </div>
                        <ChevronRight size={16} className="text-outline group-hover:text-primary transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[10px] font-bold text-outline uppercase tracking-[0.2em] px-1">设置与帮助</h3>
                  <div className="space-y-1">
                    <button className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-container-high transition-colors text-on-surface-variant font-bold text-sm">
                      <Settings size={20} />
                      <span>系统设置</span>
                    </button>
                    <button className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-container-high transition-colors text-on-surface-variant font-bold text-sm">
                      <HelpCircle size={20} />
                      <span>帮助中心</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Sidebar Footer */}
              <div className="p-8 border-t border-outline-variant/10">
                <button 
                  onClick={handleLogout}
                  className="w-full h-14 bg-error-container text-on-error-container rounded-2xl font-bold flex items-center justify-center gap-3 active:scale-95 transition-transform"
                >
                  <LogOut size={20} />
                  <span>退出系统</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Top App Bar */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/15">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-surface-container-low rounded-full transition-colors text-primary active:scale-90"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-primary font-headline tracking-tight hidden sm:block">
              WaterOps 水务管理系统
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors text-primary">
              <Search size={24} />
            </button>
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-fixed active:scale-90 transition-transform"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pb-24">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full bg-surface/80 backdrop-blur-md border-t border-outline-variant/15 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] z-50">
        <div className="max-w-7xl mx-auto flex justify-around items-center pt-3 pb-8 px-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center px-5 py-1.5 rounded-2xl transition-all active:scale-90",
                  isActive 
                    ? "bg-primary-fixed text-primary" 
                    : "text-on-surface-variant hover:text-primary"
                )}
              >
                <item.icon size={24} fill={isActive ? "currentColor" : "none"} />
                <span className="font-label font-semibold uppercase tracking-wider text-[10px] mt-1">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
