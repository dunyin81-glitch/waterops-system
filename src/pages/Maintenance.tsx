import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Calendar, Plus, List, LayoutGrid, MapPin, Clock, Droplets, Gauge, Settings2, Activity, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

export default function Maintenance() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => {
        setTasks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const getTypeStyle = (type: string) => {
    switch(type) {
      case 'pipe': return { icon: Droplets, iconBg: 'bg-error-container text-on-error-container', statusBg: 'bg-error text-on-error' };
      case 'meter': return { icon: Gauge, iconBg: 'bg-secondary-container text-on-secondary-container', statusBg: 'bg-secondary-fixed-dim text-on-secondary-fixed-variant' };
      case 'pump': return { icon: Settings2, iconBg: 'bg-tertiary-fixed text-on-tertiary-fixed', statusBg: 'bg-primary-fixed text-primary' };
      default: return { icon: Wrench, iconBg: 'bg-surface-container-high text-on-surface', statusBg: 'bg-surface-variant text-on-surface-variant' };
    }
  };

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-label-md font-semibold uppercase tracking-wider text-on-surface-variant mb-1">资产运营</p>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight">维护记录</h2>
        </div>
        <div className="flex bg-surface-container-low p-1 rounded-xl w-fit">
          <button className="px-6 py-2 rounded-lg bg-surface-container-lowest shadow-sm text-primary font-bold text-sm flex items-center gap-2 transition-all">
            <List size={18} />
            列表
          </button>
          <button className="px-6 py-2 rounded-lg text-on-surface-variant font-medium text-sm flex items-center gap-2 hover:bg-surface-container transition-all">
            <Calendar size={18} />
            日历
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-4 mb-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5">
            <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-wider">选择日期</label>
            <div className="relative flex items-center">
              <Calendar size={20} className="absolute left-3 text-on-surface-variant" />
              <input className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 text-on-surface" type="date" />
            </div>
          </div>
          <div className="md:col-span-5">
            <label className="block text-xs font-bold text-on-surface-variant mb-2 uppercase tracking-wider">输入地点</label>
            <div className="relative flex items-center">
              <MapPin size={20} className="absolute left-3 text-on-surface-variant" />
              <input className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 text-on-surface" placeholder="搜索街道或区域..." type="text" />
            </div>
          </div>
          <div className="md:col-span-2">
            <button className="w-full bg-primary text-on-primary py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary-container transition-colors shadow-md">
              <Search size={20} />
              搜索
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar mb-8">
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-fixed text-on-primary-fixed rounded-full text-sm font-semibold whitespace-nowrap">
          2023年10月 <ChevronDown size={16} />
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high text-on-surface-variant rounded-full text-sm font-semibold whitespace-nowrap">
          状态: 全部 <ChevronDown size={16} />
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high text-on-surface-variant rounded-full text-sm font-semibold whitespace-nowrap">
          类型: 全部 <ChevronDown size={16} />
        </button>
      </div>

      {/* Maintenance List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map((task, index) => {
          const style = getTypeStyle(task.type);
          const TaskIcon = task.icon || style.icon;
          return (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="group bg-surface-container-lowest rounded-2xl p-6 transition-all hover:translate-y-[-4px] border border-outline-variant/15 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", task.iconBg || style.iconBg)}>
                <TaskIcon size={24} />
              </div>
              <span className={cn("px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest", task.statusBg || style.statusBg)}>
                {task.status}
              </span>
            </div>
            <div className="mb-4">
              <h3 className="text-xl font-bold text-on-surface mb-1 leading-tight">{task.title}</h3>
              <p className="text-sm text-on-surface-variant font-medium">维修编号: {task.code}</p>
            </div>
            <div className="space-y-3 pt-4 border-t border-outline-variant/10">
              <div className="flex items-center gap-3 text-on-surface-variant">
                <MapPin size={18} />
                <span className="text-sm">{task.location}</span>
              </div>
              <div className="flex items-center gap-3 text-on-surface-variant">
                <Clock size={18} />
                <span className="text-sm">{task.time}</span>
              </div>
            </div>
          </motion.div>
        )})}

        {/* Metric Card */}
        <div className="bg-gradient-to-br from-primary to-primary-container rounded-2xl p-8 flex flex-col justify-between text-on-primary shadow-lg shadow-primary/20">
          <div>
            <Activity size={32} className="mb-4" />
            <h4 className="text-sm font-bold opacity-80 uppercase tracking-widest">平均维修时间 (MTTR)</h4>
          </div>
          <div>
            <p className="text-5xl font-black tracking-tighter mb-1">4.2h</p>
            <p className="text-xs opacity-70">本月平均响应时间</p>
          </div>
        </div>
      </div>

      {/* FAB */}
      <Link 
        to="/maintenance/new"
        className="fixed bottom-24 right-6 w-16 h-16 bg-primary text-on-primary rounded-2xl flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all z-40 group"
      >
        <Plus size={32} className="transition-transform group-hover:rotate-90" />
      </Link>
    </div>
  );
}

function ChevronDown({ size, className }: { size?: number, className?: string }) {
  return (
    <svg 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
}
