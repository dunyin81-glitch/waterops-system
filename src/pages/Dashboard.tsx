import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Wrench, CreditCard, Users, ChevronRight, Sun, CheckCircle2, Receipt, Construction } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => {
        if (data.stats) setStats(data.stats);
        if (data.activities) setActivities(data.activities);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const iconMap: Record<string, any> = { Wrench, CreditCard, Users, CheckCircle2, Receipt, Construction };

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto space-y-8">
      {/* Welcome Message */}
      <section>
        <p className="text-on-surface-variant font-medium mb-1">运行概览</p>
        <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">系统状态：良好</h2>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "p-6 rounded-xl shadow-[0_-4px_12px_rgba(0,0,0,0.02)] border border-outline-variant/15 flex flex-col justify-between h-40 group transition-all duration-300",
              stat.bg,
              stat.hoverBg
            )}
          >
            <div className="flex justify-between items-start">
              {(() => {
                const StatIcon = typeof stat.icon === 'string' ? iconMap[stat.icon] : stat.icon || Wrench;
                return <StatIcon className={cn("w-8 h-8", stat.color, "group-hover:text-inherit")} />;
              })()}
              {stat.avatars ? (
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-surface bg-surface-dim" />
                  ))}
                </div>
              ) : (
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded",
                  stat.statusBg || "text-on-surface-variant group-hover:text-primary-fixed"
                )}>
                  {stat.status}
                </span>
              )}
            </div>
            <div>
              <h3 className="text-3xl font-bold text-on-surface group-hover:text-inherit">{stat.value}</h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant group-hover:text-primary-fixed">
                {stat.label}
              </p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Map & Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Map View */}
        <div className="lg:col-span-8 bg-surface-container-low rounded-2xl overflow-hidden relative min-h-[400px]">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_c4EYVBALaob9-l4dJuSv3SJRxq50yKlj4oiTCVKnARFEyOcOs-ip93f2bmcDJ98HESC0TKcZAhNxK2DeSPDss8flIAZzTRf4FhZVwnq2khbPlhauSonLVWgUCAiufSknzwrTXzqJ8he99HhQYz8AaXPMR-ihes-QHdqKV6-1T6uTFTlQGayvi3nlwYByJLmWSM3LqjqINBCeLVegRuzyMmGivSCHS5toKInD8h0ND-wq1lOfZhI1GtlfnSO7AZvvw-i6_kEcRnX8" 
              alt="Service Area Map" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-transparent to-transparent"></div>
          
          <div className="absolute top-4 left-4 z-10">
            <div className="bg-surface-container-lowest/90 backdrop-blur-md p-3 rounded-xl shadow-lg border border-outline-variant/15">
              <h4 className="text-sm font-bold text-on-surface flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                实时维修网络
              </h4>
            </div>
          </div>

          <div className="absolute top-1/2 left-1/3 z-10">
            <div className="relative">
              <div className="text-primary drop-shadow-md">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded text-[10px] font-bold shadow-sm whitespace-nowrap">
                04 号泵站
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-primary-container text-on-primary-container p-8 rounded-2xl flex flex-col justify-center gap-6 shadow-xl shadow-primary/10">
            <h4 className="text-xl font-bold tracking-tight">调度中心</h4>
            <div className="grid grid-cols-1 gap-4">
              <Link to="/maintenance/new" className="flex items-center justify-between w-full bg-surface-container-lowest text-primary py-4 px-6 rounded-xl font-bold transition-transform active:scale-95">
                <span className="flex items-center gap-3"><Wrench size={20} /> 新建维护任务</span>
                <ChevronRight size={20} />
              </Link>
              <Link to="/payments/new" className="flex items-center justify-between w-full bg-primary text-on-primary py-4 px-6 rounded-xl font-bold shadow-lg shadow-primary/20 transition-transform active:scale-95">
                <span className="flex items-center gap-3"><CreditCard size={20} /> 新建缴费单</span>
                <ChevronRight size={20} />
              </Link>
            </div>
          </div>

          {/* Weather Widget */}
          <div className="bg-tertiary-container/10 p-6 rounded-2xl border border-tertiary/10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-tertiary font-bold text-sm uppercase tracking-widest">现场环境</span>
              <Sun className="text-tertiary" size={20} />
            </div>
            <p className="text-2xl font-bold text-on-surface">29°C <span className="text-sm font-normal text-on-surface-variant ml-2">晴朗</span></p>
            <p className="text-xs text-on-surface-variant mt-2 font-medium">非常适合进行外部管道巡检</p>
          </div>
        </div>
      </section>

      {/* Recent Activities */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-on-surface">近期动态</h3>
          <button className="text-primary font-bold text-sm hover:underline">查看全部</button>
        </div>
        <div className="bg-surface-container-low rounded-2xl p-2 space-y-1">
          {activities.map((activity) => (
            <div key={activity.id} className="bg-surface-container-lowest p-4 rounded-xl flex items-center justify-between group transition-colors hover:bg-primary-fixed/30">
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", activity.iconBg, activity.iconColor)}>
                  {(() => {
                    const ActIcon = typeof activity.icon === 'string' ? iconMap[activity.icon] : activity.icon || CheckCircle2;
                    return <ActIcon size={24} />;
                  })()}
                </div>
                <div>
                  <p className="text-on-surface font-bold">{activity.title}</p>
                  <p className="text-on-surface-variant text-sm">{activity.subtitle}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest", activity.statusBg)}>
                  {activity.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
