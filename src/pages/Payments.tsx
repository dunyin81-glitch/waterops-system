import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

export default function Payments() {
  const [records, setRecords] = useState<any[]>([]);
  const [total, setTotal] = useState('0');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/payments')
      .then(res => res.json())
      .then(data => {
        setRecords(data);
        const sum = data.reduce((acc: number, curr: any) => acc + Number(curr.amount || 0), 0);
        setTotal(sum >= 1000 ? (sum / 1000).toFixed(1) + 'k' : sum.toString());
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 pb-32">
      {/* Header */}
      <section className="mb-10 flex flex-col md:flex-row justify-between items-baseline gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-on-surface mb-1">收缴台账</h2>
          <p className="text-on-surface-variant font-medium">监控当前季度的收入和账单周期。</p>
        </div>
        <div className="bg-surface-container-low p-4 rounded-xl flex items-center gap-4 min-w-[160px]">
          <div className="w-2 h-10 bg-primary rounded-full"></div>
          <div>
            <span className="block text-xs uppercase font-bold tracking-widest text-outline">总实收金额</span>
            <span className="text-xl font-bold">¥{total}</span>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex-1 bg-surface-container-high rounded-full px-4 py-2.5 flex items-center gap-2">
          <Search size={18} className="text-outline" />
          <input 
            className="bg-transparent border-none w-full p-0 text-body-lg focus:ring-0 placeholder:text-on-surface-variant/50" 
            placeholder="搜索缴费人..." 
            type="text"
          />
        </div>
        <button className="bg-surface-container-high p-2.5 rounded-full hover:bg-surface-container-highest transition-colors">
          <SlidersHorizontal size={18} className="text-on-surface-variant" />
        </button>
      </div>

      {/* Billing Records List */}
      <div className="space-y-4">
        {records.map((record, index) => (
          <motion.div
            key={record.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-surface-container-lowest p-5 rounded-xl transition-all hover:translate-x-1 border-l-4 border-transparent hover:border-primary flex items-center justify-between shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center font-bold",
                index % 2 === 0 ? "bg-primary-fixed text-primary" : "bg-secondary-fixed text-secondary"
              )}>
                {record.initials}
              </div>
              <div>
                <h3 className="text-title-md font-bold text-on-surface">{record.name}</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-label-md font-semibold text-outline uppercase tracking-wider">{record.region}</span>
                  <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                  <span className="text-label-md text-on-surface-variant">{record.date}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="text-xl font-black text-on-surface">¥{record.amount}</span>
              <div className="bg-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-on-secondary-fixed-variant">
                {record.method}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* FAB */}
      <Link 
        to="/payments/new"
        className="fixed bottom-24 right-6 w-16 h-16 rounded-full bg-primary text-on-primary shadow-2xl flex items-center justify-center active:scale-95 transition-transform z-50"
      >
        <Plus size={32} />
      </Link>
    </div>
  );
}
