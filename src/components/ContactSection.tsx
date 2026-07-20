'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Award, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../data/translations';

import { useLanguage } from './providers/LanguageProvider';

interface ContactSectionProps {
  language?: 'en' | 'zh';
}

export default function ContactSection({ language: propLanguage }: ContactSectionProps = {}) {
  const { language: contextLanguage } = useLanguage();
  const language = propLanguage || contextLanguage;
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [formSent, setFormSent] = useState(false);
  const [errMsg, setErrMsg] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  const t = TRANSLATIONS[language];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !subject || !message) {
      setErrMsg(
        language === 'zh'
          ? '请在发射调度信件前填写完整的联络凭证字段！'
          : 'Please complete all form credentials prior to launching the courier.'
      );
      return;
    }

    setErrMsg('');
    setBookingRef('DISPATCH-' + Math.floor(100000 + Math.random() * 900000));
    setFormSent(true);
  };

  const contactData = [
    {
      icon: Phone,
      title: t.contact.telephoneSupport,
      description: t.contact.telDesc,
      details: t.contact.telDetail,
      label: language === 'zh' ? '热线运营中心' : 'Call Operator'
    },
    {
      icon: Mail,
      title: t.contact.emailQueries,
      description: t.contact.emailDesc,
      details: t.contact.emailDetail,
      label: language === 'zh' ? '电子邮件' : 'Email Inbox'
    },
    {
      icon: MapPin,
      title: t.contact.registeredOffice,
      description: t.contact.officeDesc,
      details: t.contact.officeLocation,
      label: language === 'zh' ? '查看地图' : 'Get Directions'
    }
  ];

  return (
    <div className="py-16 md:py-24 bg-white" id="contact-view-root">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Page Head */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block mb-2">
            {t.contact.badge}
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-brand-green">
            {t.contact.title}
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-sans leading-relaxed">
            {t.contact.desc}
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Coordinates details */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-display font-black text-brand-green text-xl mb-4">
              {language === 'zh' ? '西北探索官方基地联络枢纽' : 'Our Basecamp Hubs'}
            </h3>

            <div className="space-y-4 font-sans">
              {contactData.map((node, index) => {
                const IconComponent = node.icon;
                return (
                  <div 
                    key={index}
                    className="p-5 rounded-2xl border border-slate-100 hover:border-brand-green/20 bg-slate-50/50 hover:bg-slate-50 transition-all flex items-start space-x-4"
                  >
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-brand-green-light text-brand-green flex items-center justify-center">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-slate-800 text-sm">{node.title}</h4>
                      <p className="text-xs text-slate-500 mt-1 mb-2 leading-relaxed">
                        {node.description}
                      </p>
                      <span className="font-mono text-xs font-bold text-brand-green bg-brand-green-light px-2.5 py-1 rounded-md block w-fit">
                        {node.details}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick trust assurances */}
            <div className="p-5 rounded-2xl bg-brand-apricot-light border border-brand-apricot/10 mt-6 space-y-3 font-sans">
              <span className="text-[10px] font-bold text-brand-apricot uppercase tracking-widest block font-mono">
                {language === 'zh' ? '安全与时效承诺：' : 'Assurances:'}
              </span>
              <div className="flex items-start text-xs text-brand-apricot-dark space-x-2">
                <Clock className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  {language === 'zh' 
                    ? '我们在工作时间内通常会在 1 小时内极速答复所有常规团队咨询。' 
                    : 'We answer standard inquiries inside 1-2 hours during business schedules.'}
                </span>
              </div>
              <div className="flex items-start text-xs text-brand-apricot-dark space-x-2">
                <Award className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  {language === 'zh' 
                    ? '100% 的高山挑夫、厨师、后勤协作人员均依法购买最高额度高空人身意外伤害保险。' 
                    : '100% of our mountain porters and support staff are fully insured.'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form or Success banner */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!formSent ? (
                <motion.div
                  key="contact-form-node"
                  className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-display font-extrabold text-lg text-slate-800 mb-2">
                    {t.contact.formSubtitle}
                  </h3>
                  <p className="text-xs text-slate-500 mb-6 font-sans">
                    {t.contact.formDesc}
                  </p>

                  {errMsg && (
                    <div className="bg-red-50 text-red-750 text-xs p-3.5 rounded-xl mb-4 border border-red-200 font-mono">
                      {errMsg}
                    </div>
                  )}

                  <form onSubmit={handleContactSubmit} className="space-y-4 font-sans">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block font-mono">
                          {t.contact.fullName}
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={language === 'zh' ? '拼音，例如: MARX WANG' : 'e.g. Abid Ali Khan'}
                          id="contact-name"
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/15 text-slate-800 font-medium"
                          required
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block font-mono">
                          {t.contact.email}
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@domain.com"
                          id="contact-email"
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/15 text-slate-800"
                          required
                        />
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block font-mono">
                        {t.contact.subject}
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder={language === 'zh' ? '例如：定制2027科考穿越及无人机航拍许可代办' : 'e.g. Corporate Charter Skardu Itinerary Permit Option'}
                        id="contact-subject"
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/15 text-slate-800 font-semibold"
                        required
                      />
                    </div>

                    {/* Message body input */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block font-mono">
                        {t.contact.message}
                      </label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={language === 'zh' ? '请提供您大致的期望出发时间、团队规模、是否有高海拔活动履历或对餐饮的极端偏好。' : 'Please write about dietary preferences, group sizing, desired acclimatization schedule, or experience metrics...'}
                        id="contact-message"
                        rows={4}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-green/15 text-slate-800 resize-none text-[12px] leading-relaxed"
                        required
                      />
                    </div>

                    {/* Submit action */}
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      className="custom-button-action w-full py-3.5 rounded-xl bg-brand-green text-white font-display font-bold text-sm tracking-wide shadow-md hover:bg-brand-green-dark border border-brand-green transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-[0.98]"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.contact.submit}</span>
                    </button>
                  </form>
                </motion.div>
              ) : (
                // Clean form submission success panel
                <motion.div
                  key="contact-success-node"
                  className="bg-emerald-50 rounded-3xl p-8 border border-emerald-150 text-center shadow-lg font-sans"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 text-emerald-650 flex items-center justify-center mb-5">
                    <CheckCircle2 className="h-9 w-9 stroke-[2.5]" />
                  </div>

                  <span className="text-xs uppercase font-mono tracking-widest font-bold text-emerald-650 block mb-1">
                    {language === 'zh' ? '山地无线电传输成功' : 'Courier Dispatch Succeeded'}
                  </span>
                  <h3 className="font-display font-black text-2xl text-brand-green mb-3">
                    {t.contact.successTitle}
                  </h3>
                  
                  <div className="bg-white p-5 rounded-2xl text-left text-xs text-slate-650 space-y-2 border border-emerald-100 max-w-md mx-auto mb-6">
                    <p className="font-sans leading-relaxed text-slate-700">
                      {language === 'zh' ? (
                        <span>尊贵的 <strong>{fullName}</strong> 队友，我们已收悉标题为“<strong>{subject}</strong>”的定制探险专线申报材料。</span>
                      ) : (
                        <span>Thank you, <strong>{fullName}</strong>. We have acknowledged your electronic courier addressing "<strong>{subject}</strong>".</span>
                      )}
                    </p>
                    <p className="font-mono text-[10px] text-slate-400">
                      {t.contact.refLabel}: <strong>{bookingRef}</strong>
                    </p>
                    <p className="font-mono text-[10px] text-slate-400">
                      {language === 'zh' ? '预审回退邮箱' : 'Response routing address'}: <strong>{email}</strong>
                    </p>
                  </div>

                  <p className="text-xs text-emerald-700 mb-6 font-medium px-4">
                    {t.contact.successDesc}
                  </p>

                  <button
                    onClick={() => {
                      setFormSent(false);
                      setFullName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    id="contact-reset-btn"
                    className="px-6 py-2.5 rounded-xl bg-brand-green text-white text-xs font-bold font-display hover:bg-brand-green-dark transition-all cursor-pointer select-none active:scale-95"
                  >
                    {t.contact.backBtn}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
}
