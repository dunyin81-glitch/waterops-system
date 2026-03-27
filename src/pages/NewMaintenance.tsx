import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Camera, MapPin, RefreshCw, X, ChevronDown, User, Flag } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function NewMaintenance() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    type: 'pump',
    description: '',
    assignee: '马库斯 (首席技师)'
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: formData.type === 'pump' ? '泵站维修' : formData.type === 'valve' ? '阀门校准' : formData.type === 'pipe' ? '管道测试' : '其他',
          type: formData.type,
          description: formData.description,
          assignee: formData.assignee
        })
      });
      if (res.ok) {
        navigate('/maintenance');
      }
    } catch(err) {
      console.error(err);
    }
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Top Bar */}
      <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/15">
        <div className="flex items-center justify-between px-6 py-4 max-w-2xl mx-auto w-full">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="text-primary hover:bg-surface-container-low transition-colors active:scale-95 duration-200 rounded-full p-2 flex items-center justify-center"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="font-headline text-xl font-bold tracking-tight text-primary">新增维修记录</h1>
          </div>
          <button onClick={handleSave} disabled={saving} className="bg-primary text-on-primary px-6 py-2 rounded-xl font-bold active:scale-95 duration-200 shadow-sm disabled:opacity-50">
            {saving ? '保存中...' : '保存'}
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-8 w-full">
        {/* Metadata Section */}
        <section className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-surface-container-low rounded-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-on-secondary-container mb-1">维修ID</p>
            <p className="text-lg font-bold text-primary">MNT-88294</p>
          </div>
          <div className="p-4 bg-surface-container-low rounded-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-on-secondary-container mb-1">日期/时间</p>
            <p className="text-lg font-bold text-on-surface">10月24日, 09:12 AM</p>
          </div>
        </section>

        {/* Core Fields */}
        <section className="space-y-6">
          <div className="group">
            <label className="block text-sm font-bold text-on-surface-variant mb-2 px-1">维修类型</label>
            <div className="relative">
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full h-14 pl-4 pr-10 bg-surface-container-high border-none rounded-xl appearance-none focus:ring-0 focus:bg-primary-fixed transition-colors"
              >
                <option value="pump">泵站维修</option>
                <option value="valve">阀门校准</option>
                <option value="pipe">管道完整性测试</option>
                <option value="filter">过滤系统冲洗</option>
                <option value="electrical">电气面板检查</option>
              </select>
              <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline" />
            </div>
          </div>
          <div className="group">
            <label className="block text-sm font-bold text-on-surface-variant mb-2 px-1">维修描述</label>
            <textarea 
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full p-4 bg-surface-container-high border-none rounded-xl focus:ring-0 focus:bg-primary-fixed transition-colors resize-none placeholder:text-outline" 
              placeholder="请详细描述发现的问题及所需零件..." 
              rows={4}
            />
          </div>
        </section>

        {/* Photo Upload */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <label className="text-sm font-bold text-on-surface-variant">照片记录</label>
            <span className="text-xs font-medium text-outline">最多 5 张照片</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button className="aspect-square bg-surface-container-high rounded-xl border-2 border-dashed border-outline-variant flex flex-col items-center justify-center text-outline hover:bg-surface-container-highest transition-colors">
              <Camera size={32} />
              <span className="text-[10px] mt-1 font-bold uppercase">添加</span>
            </button>
            <div className="aspect-square relative rounded-xl overflow-hidden group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI7h4X6g66hRmHF3ugmjI6-ob0EMAZrwO9QwvFn8bE1oqWJi2CkRrMb2U4uvKmz3uQq4f-6DqOenQn0tLAtP9v0TMHl2jPVk7Wz2NQBBOmp3mbU9A2Zq37nvntL2AVDqDU51PKzq_0bstuw0x_W5GxotTUhFHclO9Z6wMDKk8ddNiXywzHLZ_fjSKb_lWsB8id2_Hlr2Pn2dWvmMb5U-g5IE_6o1oGrfZfiA1xt3J392KB9wcQ5niM8RYb2Mlxg0pQ5wKBzDXqoqbu" 
                alt="Valve" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full backdrop-blur-sm">
                <X size={14} />
              </button>
            </div>
            <div className="aspect-square relative rounded-xl overflow-hidden group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9PS-mwCZX_Yfo7yQbBh2z2ejprv1b4S8iCrihBykwP6NIzn3BUizYRt8txioc6P4Pel6k_37dTMewfuF2q77khL0AKsoBJMwVE9Yi2Fw8mA5FsuJV9lMvWQ7DZKG5j7z-BnmmJ8dN-zo9HD-uHcZXedgb46kVeAYIOJ-5zhpK9EZdfGMRFtSfUWcwk9MOeOLXsnLO8aaISvw-0JRHhTtAYub-Ut4e_p_qKeX5sfVI62soVj1Qlu_tQpnASmcNYax7iJeWppCqkHg-" 
                alt="Pump" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full backdrop-blur-sm">
                <X size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* GPS Location */}
        <section className="space-y-4">
          <label className="block text-sm font-bold text-on-surface-variant px-1">现场位置</label>
          <div className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/15">
            <div className="h-40 w-full relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD21FGoTU9HzJsnLHsE2tT5zUkaCxOc1p00A435K5Zlyy57IIxbbwxo41c8di5bWK32qZ9F0yzk92hPYFi5MRSpwKO_BLMguAYLpTS-bvv13h9TrZtLFmzh3Xgrvv1BlD8fvsq7QGgEiHjs2pWUaR4WGTwu8m9ltSc3vZKypL9SqGVDbTlBRcEC1TV_lborGYIEEjNKycrtyKgKKifTZnbAtFJMClMU023fX6CSJv3j-TOY3oyPPyn0ImIRzzQHHYgSs4BdKIgLFika" 
                alt="Map" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin size={40} className="text-primary" fill="currentColor" />
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-outline uppercase tracking-wider">坐标</p>
                <p className="font-mono text-sm font-bold">39.7392° N, 104.9903° W</p>
              </div>
              <button className="text-primary font-bold text-sm flex items-center gap-1">
                <RefreshCw size={14} /> 刷新
              </button>
            </div>
          </div>
        </section>

        {/* Status & Assignee */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2 px-1">状态</label>
            <div className="relative">
              <select className="w-full h-14 pl-4 pr-10 bg-secondary-container text-on-secondary-container border-none rounded-xl appearance-none focus:ring-0 font-bold uppercase text-xs tracking-widest">
                <option selected>待处理</option>
                <option>进行中</option>
                <option>已解决</option>
                <option>已上报</option>
              </select>
              <Flag size={20} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-on-surface-variant mb-2 px-1">负责人</label>
            <div className="relative">
              <select 
                value={formData.assignee}
                onChange={(e) => setFormData({...formData, assignee: e.target.value})}
                className="w-full h-14 pl-12 pr-10 bg-surface-container-high border-none rounded-xl appearance-none focus:ring-0"
              >
                <option value="马库斯 (首席技师)">马库斯 (首席技师)</option>
                <option value="陈莎拉 (土木工程师)">陈莎拉 (土木工程师)</option>
                <option value="大卫·米勒 (电工)">大卫·米勒 (电工)</option>
              </select>
              <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" />
              <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
