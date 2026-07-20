'use client';

import React, { useState } from 'react';
import { TOURS_DATA } from '@/data/toursData';
import { TRANSLATIONS, TOURS_DATA_TRANSLATIONS } from '@/data/translations';
import { useLanguage } from '@/components/providers/LanguageProvider';
import { useBooking } from '@/components/providers/BookingProvider';
import { CheckCircle, Calendar, Compass, ArrowRight, ChevronDown, ChevronUp, MapPin, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TourDetailView({ tourId }: { tourId: string }) {
  const { language } = useLanguage();
  const { openBookingModal } = useBooking();
  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);

  const tour = TOURS_DATA.find(t => t.id === tourId);
  const t = TRANSLATIONS[language];

  if (!tour) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-3xl font-display font-extrabold text-slate-900 mb-4">Expedition Not Found</h1>
        <p className="text-slate-600 mb-8 max-w-md">We couldn&apos;t locate the expedition &quot;{tourId}&quot;. It may have been archived or updated.</p>
        <Link href="/itineraries" className="px-6 py-3 bg-brand-apricot text-white font-bold rounded-xl hover:bg-brand-apricot-dark transition-all">
          Browse All Itineraries
        </Link>
      </div>
    );
  }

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
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <Link
          href="/itineraries"
          className="inline-flex items-center space-x-2 text-slate-600 hover:text-brand-apricot font-bold text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{language === 'zh' ? '返回所有行程列表' : 'Back to All Itineraries'}</span>
        </Link>

        {/* Main Content Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          {/* Hero Image Banner */}
          <div className="relative h-80 sm:h-96 w-full">
            <img
              src={tour.image}
              alt={localTour.title}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="inline-flex items-center space-x-1.5 bg-brand-apricot text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 shadow-md">
                <MapPin className="h-3 w-3" />
                <span>{tour.region === 'Gilgit' && language === 'zh' ? '吉尔吉特地区' : tour.region === 'Hunza' && language === 'zh' ? '罕萨地区' : tour.region === 'Skardu' && language === 'zh' ? '斯卡杜地区' : `${tour.region} Province`}</span>
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight drop-shadow-sm">
                {localTour.title}
              </h1>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Overview & Itinerary */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-brand-green mb-4 border-b pb-3">
                  {language === 'zh' ? '路线综述与绝景核心亮点' : 'Overview & Highlights'}
                </h2>
                <p className="text-slate-650 text-base leading-relaxed mb-6 font-sans">
                  {localTour.longDescription}
                </p>

                <ul className="grid grid-cols-1 gap-3 bg-slate-50 p-6 rounded-2xl border border-slate-100 font-sans">
                  {localTour.highlights.map((hlt, idx) => (
                    <li key={idx} className="flex items-start text-sm text-slate-700">
                      <CheckCircle className="h-5 w-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                      <span>{hlt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Day-by-Day Interactive Accordion Itinerary */}
              <div>
                <h2 className="font-display text-2xl font-extrabold text-brand-green mb-4 border-b pb-3 flex items-center justify-between">
                  <span>{t.tourDetail.itineraryTimeline}</span>
                  <span className="text-xs font-mono text-slate-400 font-normal">
                    {language === 'zh' ? '点击天数展开对应细化指南' : 'Click day to expand'}
                  </span>
                </h2>

                <div className="space-y-3 mt-4 font-sans">
                  {localTour.itinerary.map((it, idx) => {
                    const isOpen = activeDayIndex === idx;
                    return (
                      <div
                        key={idx}
                        className={`border rounded-2xl transition-all overflow-hidden ${
                          isOpen ? 'bg-slate-50 border-brand-apricot shadow-sm' : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <button
                          onClick={() => setActiveDayIndex(isOpen ? -1 : idx)}
                          className="w-full text-left p-4 md:p-5 flex items-center justify-between font-display font-bold text-sm md:text-base text-slate-800 cursor-pointer focus:outline-none"
                        >
                          <span className="flex items-center space-x-3">
                            <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-mono font-bold shrink-0 ${
                              isOpen ? 'bg-brand-apricot text-white' : 'bg-slate-200 text-slate-700'
                            }`}>
                              {it.day}
                            </span>
                            <span>{it.title}</span>
                          </span>
                          {isOpen ? <ChevronUp className="h-5 w-5 text-brand-apricot shrink-0" /> : <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />}
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 font-sans mt-2">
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
              <div className="bg-gradient-to-br from-brand-green-dark to-brand-green text-white p-6 rounded-3xl shadow-xl relative overflow-hidden sticky top-28">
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
                    onClick={() => openBookingModal(tour.id, localTour.title)}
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
        </div>
      </div>
    </div>
  );
}
