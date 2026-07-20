'use client';

import { useState } from 'react';
import { Tour } from '../types';
import { X, Calendar, CheckCircle, Compass, ArrowRight, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS, TOURS_DATA_TRANSLATIONS } from '../data/translations';

interface TourDetailModalProps {
  tour: Tour | null;
  onClose: () => void;
  onBook: (tourId: string, tourTitle: string) => void;
  language: 'en' | 'zh';
}

export default function TourDetailModal({
  tour,
  onClose,
  onBook,
  language
}: TourDetailModalProps) {
  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);
  const t = TRANSLATIONS[language];

  if (!tour) return null;

  const localTour = TOURS_DATA_TRANSLATIONS[language].find(item => item.id === tour.id) || tour;

  const getDifficultyLabel = (level: string) => {
    if (language === 'zh') {
      switch (level) {
        case 'Easy': return '轻便 / 观光';
        case 'Moderate': return '中等高山';
        case 'Extreme': return '极限垭口';
        default: return level;
      }
    }
    return level;
  };

  const inclusions = language === 'zh' ? [
    '包含国内支线双引擎机票、全程全接送及四驱吉普车终端',
    '特聘常年带队、熟悉当地微环境的持证资深金牌向导与翻译',
    '高配多层极限保暖高山营帐、加热双层公共餐厅帐与专业野奢膳食宿营团队',
    '覆盖全体挑夫、安保人员劳保薪酬与进入吉尔吉特、K2军事敏感区所涉特许证件费',
    '常备高精度卫星对讲呼叫模块、专业极限急救药箱及多重富足便携救援氧气罐'
  ] : [
    'Domestic flights & jeep terminals',
    'Licensed high-altitude local guide',
    'Professional cooks and stable camp tents',
    'All porter fees and park permits',
    'First Aid & Oxygen reserves'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto" id="tour-detail-modal-root">
        {/* Backdrop overlay */}
        <motion.div
          className="fixed inset-0 bg-brand-green-dark/85 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Window Container */}
        <div className="flex min-h-screen items-center justify-center p-4">
          <motion.div
            className="relative w-full max-w-4xl rounded-3xl bg-white text-slate-800 shadow-2xl overflow-hidden overflow-y-auto max-h-[90vh]"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              id="close-itinerary-modal-btn"
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white transition-all active:scale-95 cursor-pointer"
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Hero Image Header Banner */}
            <div className="relative h-72 md:h-80 w-full">
              <img
                src={tour.image}
                alt={localTour.title}
                className="h-full w-full object-cover animate-fade-in"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="inline-flex items-center space-x-1.5 bg-brand-apricot text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 shadow-md">
                  <MapPin className="h-3 w-3" />
                  <span>{tour.region === 'Gilgit' && language === 'zh' ? '吉尔吉特地区' : tour.region === 'Hunza' && language === 'zh' ? '罕萨地区' : tour.region === 'Skardu' && language === 'zh' ? '斯卡杜地区' : `${tour.region} Province`}</span>
                </span>
                <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight drop-shadow-sm">
                  {localTour.title}
                </h2>
              </div>
            </div>

            {/* Modal Body Grid */}
            <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Descriptions & Detailed Itineraries */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h3 className="font-display text-xl font-extrabold text-brand-green mb-3 border-b pb-2">
                    {language === 'zh' ? '路线综述与绝景核心亮点' : 'Overview & Highlights'}
                  </h3>
                  <p className="text-slate-650 text-sm md:text-base leading-relaxed mb-4 font-sans">
                    {localTour.longDescription}
                  </p>

                  <ul className="grid grid-cols-1 md:grid-cols-1 gap-2 mt-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 font-sans">
                    {localTour.highlights.map((hlt, idx) => (
                      <li key={idx} className="flex items-start text-xs text-slate-700">
                        <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 shrink-0 mt-0.5" />
                        <span>{hlt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Day-by-Day Interactive Accordion Itinerary */}
                <div>
                  <h3 className="font-display text-xl font-extrabold text-brand-green mb-3 border-b pb-2 flex items-center justify-between">
                    <span>{t.tourDetail.itineraryTimeline}</span>
                    <span className="text-xs font-mono text-slate-400 font-normal">
                      {language === 'zh' ? '点击天数展开对应细化指南' : 'Click day to expand'}
                    </span>
                  </h3>

                  <div className="space-y-2 mt-4 font-sans">
                    {localTour.itinerary.map((it, idx) => {
                      const isOpen = activeDayIndex === idx;
                      return (
                        <div
                          key={it.day}
                          className={`rounded-2xl border transition-all duration-300 ${
                            isOpen 
                              ? 'border-brand-green bg-brand-green-light/40 shadow-sm' 
                              : 'border-slate-100 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <button
                            onClick={() => setActiveDayIndex(isOpen ? -1 : idx)}
                            id={`itinerary-day-tab-${it.day}`}
                            className="w-full flex items-center justify-between p-4 text-left outline-none cursor-pointer"
                          >
                            <div className="flex items-center space-x-3.5">
                              <span className="flex-shrink-0 h-10 w-10 rounded-xl bg-brand-green text-white flex items-center justify-center font-display font-extrabold text-sm shadow-md">
                                D{it.day}
                              </span>
                              <div>
                                <h4 className="font-display font-bold text-sm md:text-base text-brand-green select-none">
                                  {it.title}
                                </h4>
                                <span className="text-[10px] text-slate-400 uppercase font-mono block">
                                  {language === 'zh' ? '阶段路线细分' : 'Stage Description'}
                                </span>
                              </div>
                            </div>
                            {isOpen ? (
                              <ChevronUp className="h-5 w-5 text-brand-green" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-slate-400" />
                            )}
                          </button>

                          {isOpen && (
                            <div className="px-4 pb-4 pl-14 text-sm text-slate-650 border-t border-slate-100/55 pt-3 leading-relaxed animate-fade-in-up font-sans">
                              {it.description}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Pricing, Fast booking widget, Quick stats */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-gradient-to-br from-brand-green-dark to-brand-green text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 opacity-5 pointer-events-none">
                    <Compass className="h-44 w-44" />
                  </div>

                  <span className="text-xs uppercase tracking-widest font-mono text-brand-apricot block mb-1">
                    {language === 'zh' ? '专属特惠打包费用' : 'Special Package Pricing'}
                  </span>
                  
                  <div className="flex items-baseline space-x-2 mb-4">
                    <span className="font-display font-extrabold text-3xl text-white">{tour.price}</span>
                    <span className="text-xs text-slate-300 font-sans">/{language === 'zh' ? '人均核算' : 'person'}</span>
                  </div>

                  <div className="space-y-4 border-t border-white/10 pt-4 text-xs font-sans">
                    <div className="flex justify-between">
                      <span className="text-slate-300">{t.tourDetail.difficultyRating}</span>
                      <span className="font-bold uppercase tracking-wider text-brand-apricot">{getDifficultyLabel(tour.difficulty)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">{language === 'zh' ? '路线活动周限' : 'Duration Limits'}</span>
                      <span className="font-bold">{tour.duration.replace('Days', language === 'zh' ? '天' : 'Days')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">{language === 'zh' ? '系统救助评级' : 'Safety Rating'}</span>
                      <span className="font-bold text-amber-400">★★★★★ 4.9</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">{language === 'zh' ? '伙食与高空帐篷' : 'Meals & Accomm.'}</span>
                      <span className="font-bold">{language === 'zh' ? '全额含餐含卡包' : 'Fully Certified'}</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={() => onBook(tour.id, localTour.title)}
                      id="itinerary-book-cta"
                      className="custom-button-action w-full py-3 rounded-2xl bg-brand-apricot text-slate-950 font-display font-black text-sm border border-brand-apricot hover:bg-transparent hover:text-white hover:border-white transition-all flex items-center justify-center space-x-2 shadow-lg cursor-pointer"
                    >
                      <span>{t.tours.bookBtn}</span>
                      <ArrowRight className="h-4 w-4 animate-pulse" />
                    </button>
                    <p className="text-[10px] text-slate-300 text-center mt-2.5 font-mono">
                      {language === 'zh' ? '*全部证件审核完结并签订国家地接合同后再付定金' : '*Payment processed upon briefing confirmation.'}
                    </p>
                  </div>
                </div>

                {/* What's Included Card */}
                <div className="border border-slate-100 p-6 rounded-3xl bg-slate-50 font-sans space-y-3">
                  <h4 className="font-display font-bold text-brand-green text-sm uppercase tracking-wider">
                    {language === 'zh' ? '全额包价明细核定表' : 'Full Inclusions Checklist'}
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-600">
                    {inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start">
                        <CheckCircle className="h-3.5 w-3.5 text-brand-green mr-2 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
