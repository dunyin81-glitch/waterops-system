import React from 'react';
import { motion } from 'motion/react';
import { FileText, Filter, Calendar, MoreHorizontal, Receipt, History } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Analytics() {
  const regions = [
    { name: '北区', value: '¥8.2k', percentage: 82 },
    { name: '中心站', value: '¥12.5k', percentage: 100 },
    { name: '西水库', value: '¥4.7k', percentage: 47 },
  ];

  const repairStatus = [
    { label: '已完成', value: '65%', color: 'bg-primary' },
    { label: '进行中', value: '15%', color: 'bg-tertiary' },
    { label: '已预约', value: '20%', color: 'bg-primary-fixed' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8 space-y-8">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <p className="text-on-surface-variant font-medium tracking-wide uppercase text-[0.7rem]">业务智能</p>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight">系统分析</h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-surface-container-high px-4 py-2.5 rounded-xl flex items-center gap-3 shadow-sm">
            <Filter size={16} className="text-primary" />
            <select className="bg-transparent border-none text-sm font-semibold text-on-surface-variant focus:ring-0 p-0 cursor-pointer">
              <option>所有服务区域</option>
              <option>北区</option>
              <option>中心站</option>
              <option>西水库</option>
            </select>
          </div>
          <div className="bg-surface-container-high px-4 py-2.5 rounded-xl flex items-center gap-3 shadow-sm">
            <Calendar size={16} className="text-primary" />
            <span className="text-sm font-semibold text-on-surface-variant">最近 30 天</span>
          </div>
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg active:scale-95 transition-transform">
            <FileText size={16} />
            导出 PDF 报表
          </button>
        </div>
      </div>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Monthly Collection */}
        <div className="md:col-span-2 bg-gradient-to-br from-surface-container-lowest to-surface-container-low p-8 rounded-[2rem] shadow-sm flex flex-col justify-between min-h-[220px]">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-on-surface-variant font-semibold text-sm mb-1">本月总计收款</p>
              <h3 className="text-5xl font-extrabold text-primary tracking-tighter">¥25,480.00</h3>
            </div>
            <div className="bg-primary-fixed text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              +12.4%
            </div>
          </div>
          <div className="mt-8 flex items-end gap-2">
            {[12, 16, 20, 14, 24].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: h * 4 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={cn(
                  "w-full rounded-t-lg",
                  i === 4 ? "bg-primary" : "bg-primary/10"
                )}
              />
            ))}
          </div>
        </div>

        {/* Pending Repairs */}
        <div className="bg-tertiary-fixed text-on-tertiary-fixed p-8 rounded-[2rem] shadow-sm flex flex-col justify-between">
          <div>
            <div className="bg-tertiary-container/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <History size={24} className="text-tertiary" />
            </div>
            <p className="font-semibold text-sm opacity-80">待修项目</p>
            <h3 className="text-6xl font-extrabold tracking-tighter">08</h3>
          </div>
          <div className="pt-4 border-t border-tertiary/10">
            <p className="text-xs font-bold uppercase tracking-wider">3 个严重故障</p>
          </div>
        </div>
      </div>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-surface-container-low p-8 rounded-[2rem]">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xl font-bold text-on-surface">各区域收款明细</h4>
            <MoreHorizontal className="text-on-surface-variant cursor-pointer" />
          </div>
          <div className="space-y-6">
            {regions.map((region) => (
              <div key={region.name} className="space-y-2">
                <div className="flex justify-between text-sm font-semibold px-1">
                  <span>{region.name}</span>
                  <span>{region.value}</span>
                </div>
                <div className="w-full bg-surface-container-highest h-3 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${region.percentage}%` }}
                    transition={{ duration: 0.8 }}
                    className="bg-primary h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pie Chart Representation */}
        <div className="bg-surface-container-low p-8 rounded-[2rem]">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xl font-bold text-on-surface">维修状态分布</h4>
            <button className="text-sm font-bold text-primary">查看物流</button>
          </div>
          <div className="flex items-center gap-12">
            <div className="relative h-40 w-40 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle className="stroke-primary-fixed" cx="18" cy="18" fill="none" r="16" strokeWidth="4"></circle>
                <circle className="stroke-primary" cx="18" cy="18" fill="none" r="16" strokeDasharray="65, 100" strokeWidth="4"></circle>
                <circle className="stroke-tertiary" cx="18" cy="18" fill="none" r="16" strokeDasharray="15, 100" strokeDashoffset="-65" strokeWidth="4"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-on-surface">24</span>
                <span className="text-[0.6rem] font-bold uppercase opacity-60">总任务数</span>
              </div>
            </div>
            <div className="space-y-4 w-full">
              {repairStatus.map((status) => (
                <div key={status.label} className="flex items-center gap-3">
                  <div className={cn("w-3 h-3 rounded-full", status.color)}></div>
                  <div className="flex-1 flex justify-between items-center">
                    <span className="text-sm font-medium">{status.label}</span>
                    <span className="text-sm font-bold">{status.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Logs */}
      <div className="space-y-4 pb-12">
        <h4 className="text-lg font-bold text-on-surface-variant px-1">最近活动日志</h4>
        <div className="space-y-3">
          <div className="bg-surface-container-lowest p-5 rounded-2xl flex items-center justify-between hover:bg-white transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <Receipt size={24} />
              </div>
              <div>
                <p className="font-bold text-on-surface">支付已处理：发票 #9928</p>
                <p className="text-xs font-semibold text-on-surface-variant">中心站区域 • 2 小时前</p>
              </div>
            </div>
            <span className="bg-primary-fixed text-primary px-3 py-1 rounded-full text-[0.65rem] font-black uppercase tracking-tighter">已完成</span>
          </div>
          <div className="bg-surface-container-low/50 p-5 rounded-2xl flex items-center justify-between hover:bg-white transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                <History size={24} />
              </div>
              <div>
                <p className="font-bold text-on-surface">维护警报：04 号泵站</p>
                <p className="text-xs font-semibold text-on-surface-variant">北区 • 5 小时前</p>
              </div>
            </div>
            <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[0.65rem] font-black uppercase tracking-tighter">待处理</span>
          </div>
        </div>
      </div>
    </div>
  );
}
