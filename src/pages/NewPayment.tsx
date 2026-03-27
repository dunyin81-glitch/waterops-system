import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CreditCard, Image as ImageIcon, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function NewPayment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    region: '北部盆地区域',
    amount: '',
    method: '移动支付'
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!formData.name || !formData.amount) return;
    setSaving(true);
    try {
      const initials = formData.name.substring(0, 2).toUpperCase();
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          initials,
          region: formData.region,
          amount: Number(formData.amount),
          method: formData.method
        })
      });
      if (res.ok) {
        navigate('/payments');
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
            <h1 className="font-headline text-xl font-bold tracking-tight text-primary">新增水费收缴</h1>
          </div>
          <button onClick={handleSave} disabled={saving} className="bg-primary text-on-primary px-6 py-2 rounded-xl font-semibold hover:opacity-90 active:scale-95 transition-all shadow-sm disabled:opacity-50">
            {saving ? '保存中...' : '保存'}
          </button>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-10 max-w-2xl mx-auto w-full">
        {/* Editorial Header */}
        <section className="mb-10">
          <span className="text-tertiary font-bold tracking-widest text-[0.7rem] uppercase bg-tertiary-fixed px-3 py-1 rounded-full">交易录入</span>
          <h2 className="text-3xl font-extrabold mt-3 tracking-tight text-on-surface">记录公用事业费收缴</h2>
          <p className="text-on-surface-variant mt-2 text-sm">填写当地水务服务的官方付款记录。所有标有 * 的字段均为审计合规必填项。</p>
        </section>

        {/* Form */}
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          {/* Primary Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-on-surface px-1">付款人姓名 *</label>
              <input 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-surface-container-high border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary focus:bg-primary-fixed transition-all placeholder:text-on-surface-variant/50" 
                placeholder="全名" 
                type="text"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-on-surface px-1">联系电话</label>
              <input 
                className="w-full bg-surface-container-high border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary focus:bg-primary-fixed transition-all placeholder:text-on-surface-variant/50" 
                placeholder="联系电话" 
                type="tel"
              />
            </div>
          </div>

          {/* Area */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-on-surface px-1">所属区域 *</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <select 
                  value={formData.region}
                  onChange={e => setFormData({...formData, region: e.target.value})}
                  className="w-full appearance-none bg-surface-container-high border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary focus:bg-primary-fixed transition-all"
                >
                  <option disabled value="">选择供水区域</option>
                  <option value="北部盆地区域">北部盆地区域</option>
                  <option value="中央大都会中心">中央大都会中心</option>
                  <option value="西部水库地带">西部水库地带</option>
                  <option value="南部沿海站点">南部沿海站点</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <ChevronDown size={20} className="text-outline" />
                </div>
              </div>
              <input 
                value={formData.region}
                onChange={e => setFormData({...formData, region: e.target.value})}
                className="w-full bg-surface-container-high border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary focus:bg-primary-fixed transition-all placeholder:text-on-surface-variant/50" 
                placeholder="或输入自定义区域" 
                type="text"
              />
            </div>
          </div>

          {/* Financials */}
          <div className="bg-surface-container-low p-6 rounded-2xl space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <CreditCard className="text-primary" size={24} />
              <h3 className="font-bold text-primary tracking-tight">财务明细</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-on-surface px-1">金额 (CNY) *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant font-bold">¥</span>
                  <input 
                    value={formData.amount}
                    onChange={e => setFormData({...formData, amount: e.target.value})}
                    className="w-full pl-8 bg-surface-container-lowest border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary transition-all font-mono font-bold text-lg" 
                    placeholder="0.00" 
                    step="0.01" 
                    type="number"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-on-surface px-1">支付方式</label>
                <div className="relative">
                  <select 
                    value={formData.method}
                    onChange={e => setFormData({...formData, method: e.target.value})}
                    className="w-full appearance-none bg-surface-container-lowest border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary transition-all"
                  >
                    <option value="现金">现金</option>
                    <option value="信用卡">信用卡</option>
                    <option value="银行转账">银行转账</option>
                    <option value="移动支付">移动钱包</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <ChevronDown size={20} className="text-outline" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Upload */}
          <div className="space-y-2">
            <label className="block text-sm font-bold text-on-surface px-1">上传凭证照片</label>
            <div className="group relative flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/30 rounded-2xl p-8 bg-surface-container-lowest hover:bg-surface-container-high transition-colors cursor-pointer">
              <input className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" type="file" />
              <div className="bg-primary-fixed rounded-full p-4 mb-4 text-primary group-hover:scale-110 transition-transform">
                <ImageIcon size={32} />
              </div>
              <p className="text-sm font-bold text-on-surface">拍摄或上传凭证</p>
              <p className="text-xs text-on-surface-variant mt-1">支持 PNG, JPG，最大 10MB</p>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2 pb-12">
            <label className="block text-sm font-bold text-on-surface px-1">备注</label>
            <textarea 
              className="w-full bg-surface-container-high border-none rounded-xl px-4 py-3.5 text-on-surface focus:ring-2 focus:ring-primary focus:bg-primary-fixed transition-all placeholder:text-on-surface-variant/50 resize-none" 
              placeholder="记录任何具体调整、漏水报告或部分付款详情..." 
              rows={4}
            />
          </div>
        </form>
      </main>

      {/* Submit Button (Mobile) */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
        <button onClick={handleSave} disabled={saving} className="w-full bg-primary text-on-primary py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform disabled:opacity-50">
          <CheckCircle2 size={24} fill="currentColor" className="text-on-primary" />
          {saving ? '提交中...' : '提交缴费记录'}
        </button>
      </div>
    </div>
  );
}
