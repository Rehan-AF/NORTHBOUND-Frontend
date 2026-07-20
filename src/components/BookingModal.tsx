'use client';

import React, { useState, useEffect } from 'react';
import { Tour } from '../types';
import { X, Calendar, User, Mail, Phone, Users, FileText, Check, Award, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../data/translations';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  tourId?: string | null;
  tourTitle?: string | null;
  tours: Tour[];
  onSubmitBooking: (booking: any) => void;
  language: 'en' | 'zh';
}

export default function BookingModal({
  isOpen,
  onClose,
  tourId,
  tourTitle,
  tours,
  onSubmitBooking,
  language
}: BookingModalProps) {
  const [selectedTourId, setSelectedTourId] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [startDate, setStartDate] = useState('');
  const [guests, setGuests] = useState<number>(1);
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [errorLine, setErrorLine] = useState('');
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [bookingRef, setBookingRef] = useState('');

  const t = TRANSLATIONS[language];

  // Pre-load Tour Selection
  useEffect(() => {
    if (tourId) {
      setSelectedTourId(tourId);
    } else if (tours.length > 0) {
      setSelectedTourId(tours[0].id);
    }
  }, [tourId, tours]);

  // Reset steps on open
  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setErrorLine('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Find active selected tour info for calculation
  const activeTourInfo = tours.find(t => t.id === selectedTourId);
  const basePriceNum = activeTourInfo 
    ? parseInt(activeTourInfo.price.replace(/[^0-9]/g, ''), 10) 
    : 1000;

  const totalCalculatedCost = basePriceNum * guests;

  const handleBookNowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !startDate || !selectedTourId) {
      setErrorLine(
        language === 'zh'
          ? '请在申请进入许可之前完整填写所有必填字段。'
          : 'Please complete all fields prior to requesting expedition credentials.'
      );
      return;
    }

    const refToken = 'NORTHBOUND-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(refToken);

    onSubmitBooking({
      ref: refToken,
      tourId: selectedTourId,
      tourTitle: activeTourInfo?.title || 'Selected Tour',
      fullName,
      email,
      phone,
      startDate,
      guests,
      specialRequests,
      totalCost: totalCalculatedCost,
      dateCreated: new Date().toLocaleDateString()
    });

    setStep('success');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop glass */}
        <motion.div
          className="fixed inset-0 bg-brand-green-dark/90 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Sheet */}
        <motion.div
          className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-slate-100 z-10"
          initial={{ scale: 0.96, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        >
          {/* Close Action */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-all cursor-pointer z-10"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {step === 'form' ? (
            <div className="p-6 md:p-8">
              {/* Header */}
              <div className="mb-6">
                <span className="text-xs font-mono font-bold text-brand-apricot block uppercase tracking-wider mb-1">
                  {t.booking.title}
                </span>
                <h3 className="font-display text-2xl font-extrabold text-brand-green">
                  {language === 'zh' ? '喀喇昆仑 & 喜马拉雅登记台' : 'Karakoram Expedition Desk'}
                </h3>
                <p className="text-xs text-slate-500 mt-1 font-sans">
                  {t.booking.formSubtitle}
                </p>
              </div>

              {errorLine && (
                <div className="bg-red-50 text-red-700 text-xs p-3.5 rounded-xl border border-red-250 mb-4 animate-fade-in-up font-mono">
                  {errorLine}
                </div>
              )}

              <form onSubmit={handleBookNowSubmit} className="space-y-4 font-sans">
                {/* Expedition Select */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'zh' ? '确认意向远征线路 *' : 'Choose Expedition Route *'}
                  </label>
                  <select
                    value={selectedTourId}
                    onChange={(e) => setSelectedTourId(e.target.value)}
                    id="booking-tour-selector"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 focus:bg-white text-slate-800 font-semibold"
                    required
                  >
                    {tours.map((t) => (
                      <option key={t.id} value={t.id}>
                        {language === 'zh' && t.id === 'k2-base-camp' ? 'K2 乔戈里Concordia大本营探险 (21天)' : language === 'zh' && t.id === 'hunza-cultural-tour' ? '罕萨风之谷及巴新边界人文游 (10天)' : language === 'zh' && t.id === 'fairy-meadows-trek' ? '仙女木屋及喜马拉雅死神峰拉练 (8天)' : `${t.title} (${t.region})`}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'zh' ? '主旅客拼音姓名 (需同护照/身份证相符) *' : 'Full Name (matching Passport / CNIC) *'}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={language === 'zh' ? '例如: WANG XIAOMIN' : 'e.g. Marcus Vance'}
                      id="booking-name-input"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 focus:bg-white text-slate-800 font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Contacts row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      {language === 'zh' ? '预订接收邮箱 *' : 'Email address *'}
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        id="booking-email-input"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 focus:bg-white text-slate-800"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      {language === 'zh' ? 'WhatsApp 电话 / 手机号 *' : 'Active phone number *'}
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +86 / +92 3XX XXXXXXX"
                        id="booking-phone-input"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 focus:bg-white text-slate-800 font-medium"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Dates & Guests Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      {language === 'zh' ? '意向启程出巡日期 *' : 'Departure Date *'}
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        id="booking-date-input"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 focus:bg-white text-slate-800"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      {language === 'zh' ? '参与总成员总数 *' : 'Number of Members *'}
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="number"
                        min="1"
                        max="24"
                        value={guests}
                        onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
                        id="booking-guests-input"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 focus:bg-white text-slate-800"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    {language === 'zh' ? '特殊的餐饮限制、保暖马匹申请、高反用药需求说明' : 'Special Equipment or Medical requirements'}
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder={language === 'zh' ? '例如：常备哮喘吸入器协助、越野段需要多备应急保暖毯、清真或全素餐等' : 'e.g., Asthma medication support, porter horseback request, vegan diet...'}
                      id="booking-special-requests-input"
                      rows={2}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-green/20 focus:bg-white text-slate-800 resize-none text-xs"
                    />
                  </div>
                </div>

                {/* Cost Indicator Card */}
                {activeTourInfo && (
                  <div className="bg-brand-green-light rounded-2xl p-4 border border-brand-green/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-extrabold uppercase font-mono text-brand-green/80 tracking-widest block">
                        {language === 'zh' ? '预估团队预算总额 (美元)' : 'Est. Cost Estimate'}
                      </span>
                      <p className="text-xs text-slate-500">
                        {activeTourInfo.price} × {guests} {language === 'zh' ? '位尊贵队员' : `member${guests > 1 ? 's' : ''}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-display font-black text-xl text-brand-green">
                        ${totalCalculatedCost.toLocaleString()}
                      </span>
                      <span className="text-[9px] text-slate-400 block font-mono">
                        {language === 'zh' ? '极速代办审核' : 'No card needed yet'}
                      </span>
                    </div>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  id="final-booking-submit-btn"
                  className="custom-button-action w-full py-3.5 rounded-xl bg-brand-apricot text-slate-950 font-display font-black text-sm tracking-wide shadow-lg hover:bg-brand-apricot-dark transition-all flex items-center justify-center space-x-2"
                >
                  <Flame className="h-4 w-4 animate-bounce" />
                  <span>{t.booking.submitBtn}</span>
                </button>
              </form>
            </div>
          ) : (
            // Success view
            <motion.div 
              className="p-8 text-center"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
            >
              <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 text-emerald-650 flex items-center justify-center mb-4">
                <Check className="h-8 w-8 stroke-[3]" />
              </div>

              <span className="text-xs font-mono font-bold text-emerald-650 tracking-widest uppercase block mb-1">
                {language === 'zh' ? '远征许可锁卡登记顺利完成' : 'Expedition Reservation Placed'}
              </span>
              <h3 className="font-display text-2xl font-black text-brand-green mb-2">
                {t.booking.successTitle}
              </h3>
              
              <div className="my-5 bg-slate-50 rounded-2xl p-4 border border-slate-100 text-left space-y-2 text-xs font-sans">
                <div className="flex justify-between border-b border-slate-200/50 pb-2">
                  <span className="text-slate-400 uppercase font-mono text-[10px]">{t.booking.voucherRef}</span>
                  <span className="font-mono font-bold text-slate-800">{bookingRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 uppercase font-mono text-[10px]">{t.booking.valleysLabel}</span>
                  <span className="font-semibold text-right max-w-x text-brand-green truncate">
                    {language === 'zh' && selectedTourId === 'k2-base-camp' ? 'K2 Concordia 冰川穿越 (21天)' : language === 'zh' && selectedTourId === 'hunza-cultural-tour' ? '沿中巴公路罕萨心印文化游 (10天)' : language === 'zh' && selectedTourId === 'fairy-meadows-trek' ? '仙女木屋及阿尔法观景脊徒步 (8天)' : activeTourInfo?.title}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 uppercase font-mono text-[10px]">{t.booking.fullNameLabel}</span>
                  <span className="font-bold text-slate-700">{fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 uppercase font-mono text-[10px]">{language === 'zh' ? '启程时刻' : 'Departing Date'}</span>
                  <span className="font-semibold text-slate-800">{startDate}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200/50 pt-2 font-semibold">
                  <span className="text-slate-500 uppercase font-mono text-[10px]">{language === 'zh' ? '参考押订总款' : 'Total Balance Due'}</span>
                  <span className="text-sm font-black text-brand-green">${totalCalculatedCost.toLocaleString()}</span>
                </div>
              </div>

              <div className="border border-brand-apricot/20 bg-brand-apricot-light p-3.5 rounded-xl text-left text-xs mb-6 text-brand-apricot-dark flex items-start gap-2.5">
                <Award className="h-4 w-4 shrink-0 mt-0.5" />
                <p className="font-sans leading-relaxed">
                  {language === 'zh' ? (
                    <span><strong>特许审核启动：</strong> 我们已经发送系统预审函与安全说明书至 <strong>{email}</strong>。随车中英双语向导将在4小时内通过 <strong>{phone}</strong> 呼叫您以协助核查防高反连体服与随身羽绒。</span>
                  ) : (
                    <span><strong>Briefing Active!</strong> We have dispatched confirmation instructions to <strong>{email}</strong>. Our local basecamp operator will reach out via mobile <strong>{phone}</strong> to confirm gear readiness.</span>
                  )}
                </p>
              </div>

              <button
                onClick={onClose}
                id="booking-success-dismiss-btn"
                className="w-full py-3 rounded-xl bg-brand-green text-white font-display font-bold text-sm tracking-wider hover:bg-brand-green-dark transition-all cursor-pointer"
              >
                {language === 'zh' ? '重回探险档案大厅' : 'Return to Guidebook'}
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
