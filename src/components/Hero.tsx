'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, Compass, ShieldCheck, Trophy, Landmark } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';

import { useLanguage } from './providers/LanguageProvider';
import { useRouter } from 'next/navigation';

interface HeroProps {
  onSearch?: (region: string, keyword: string, difficulty: string) => void;
  setActiveView?: (view: string) => void;
  language?: 'en' | 'zh';
}

export default function Hero({ onSearch, setActiveView, language: propLanguage }: HeroProps = {}) {
  const [keyword, setKeyword] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const { language: contextLanguage } = useLanguage();
  const language = propLanguage || contextLanguage;
  const t = TRANSLATIONS[language];
  const router = useRouter();

  const triggerSearch = (region: string, q: string, diff: string) => {
    if (onSearch && setActiveView) {
      onSearch(region, q, diff);
      setActiveView('itineraries');
      setTimeout(() => {
        document.getElementById('tours-catalog-root')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      router.push(`/itineraries?region=${encodeURIComponent(region)}&q=${encodeURIComponent(q)}&difficulty=${encodeURIComponent(diff)}`);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSearch(selectedRegion, keyword, selectedDifficulty);
  };

  const quickCategories = [
    { 
      name: language === 'zh' ? '斯卡杜大本营' : 'Skardu Basecamps', 
      region: 'Skardu', 
      image: 'https://images.unsplash.com/photo-1549880181-56a44cf8a4a1?auto=format&fit=crop&w=150&h=150&q=80' 
    },
    { 
      name: language === 'zh' ? '罕萨绚丽深秋' : 'Hunza Autumns', 
      region: 'Hunza', 
      image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=150&h=150&q=80' 
    },
    { 
      name: language === 'zh' ? '吉尔吉特仙女草甸' : 'Gilgit Meadows', 
      region: 'Gilgit', 
      image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=150&h=150&q=80' 
    },
  ];

  return (
    <div className="relative overflow-hidden bg-brand-green">
      {/* Background with Zoom In Animation on Mount */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          className="h-full w-full bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "linear-gradient(rgba(10, 58, 34, 0.45), rgba(7, 43, 25, 0.90)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX-wNKE99wV3IkuOHkodU0SfInD1fYMGP-E7QhN-Gf5Q&s=10",
            objectFit: "cover",
          }}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:px-8 lg:pt-36 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Taglines / Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div 
              className="inline-flex items-center space-x-2 rounded-full border border-brand-apricot/30 bg-brand-apricot/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-apricot backdrop-blur-md"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{t.hero.badge}</span>
            </motion.div>

            <motion.h1 
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {t.hero.title1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-apricot via-emerald-400 to-teal-300">
                {t.hero.gradientText}
              </span>
            </motion.h1>

            <motion.p 
              className="mx-auto lg:mx-0 max-w-xl text-base text-slate-300 sm:text-lg md:text-xl leading-relaxed font-sans"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {t.hero.tagline}
            </motion.p>

            {/* Quick Badges */}
            <motion.div 
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs text-slate-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center space-x-1.5 bg-white/5 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">
                <Trophy className="h-4 w-4 text-brand-apricot" />
                <span>{t.hero.statsTours}</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-white/5 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>{t.hero.statsSuccess}</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-white/5 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">
                <Landmark className="h-4 w-4 text-amber-400" />
                <span>{t.hero.statsRescue}</span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Tour Finder Selector */}
          <motion.div 
            className="lg:col-span-5 bg-white/95 text-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-white/20"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 70 }}
          >
            <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-brand-apricot text-white py-1 px-4 rounded-full text-xs font-bold tracking-wide uppercase shadow-md animate-pulse">
              {language === 'zh' ? '特惠远征活动进行中' : 'Special Offers Active'}
            </div>

            <h3 className="font-display text-xl font-bold text-brand-green mb-1 flex items-center gap-2">
              <Search className="h-5 w-5 text-brand-apricot" />
              <span>{t.hero.finderTitle}</span>
            </h3>
            <p className="text-xs text-slate-500 mb-6 font-sans">
              {language === 'zh' ? '通过指定区域或难度来检索专属路线资源：' : 'Filter through our premium excursions or search direct coordinates:'}
            </p>

            <form onSubmit={handleSearchSubmit} className="space-y-4">
              {/* Keyword text search */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider block">
                  {t.hero.byKeyword}
                </label>
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder={t.hero.keywordPlaceholder}
                    id="hero-search-input"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green text-sm bg-slate-50 text-slate-800"
                  />
                </div>
              </div>

              {/* Destination/Region dropdown */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider block">
                    {t.hero.byRegion}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-apricot" />
                    <select
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      id="hero-region-select"
                      className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/25 focus:border-brand-green text-sm bg-slate-50 appearance-none text-slate-800 font-medium"
                    >
                      <option value="">{t.hero.selectRegion}</option>
                      <option value="Skardu">{language === 'zh' ? '斯卡杜 (喀喇昆仑峰区)' : 'Skardu (Karakorams)'}</option>
                      <option value="Hunza">{language === 'zh' ? '罕萨 (红其拉甫路线)' : 'Hunza (Khunjerab)'}</option>
                      <option value="Gilgit">{language === 'zh' ? '吉尔吉特 (喜马拉雅西段)' : 'Gilgit (Nanga Parbat)'}</option>
                    </select>
                  </div>
                </div>

                {/* Difficulty level */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider block">
                    {t.hero.byDifficulty}
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-apricot" />
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      id="hero-difficulty-select"
                      className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/25 focus:border-brand-green text-sm bg-slate-50 appearance-none text-slate-800 font-medium"
                    >
                      <option value="">{t.hero.selectDiff}</option>
                      <option value="Easy">{language === 'zh' ? '休闲徒步 / 文化观光' : 'Easy / Cultural'}</option>
                      <option value="Moderate">{language === 'zh' ? '中等阿尔卑斯拉练' : 'Moderate Alpine'}</option>
                      <option value="Extreme">{language === 'zh' ? '极限高原垭口穿越' : 'Extreme High-Pass'}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                id="hero-search-submit-btn"
                className="custom-button-action w-full mt-4 py-3.5 rounded-xl bg-brand-green text-white font-display font-bold text-sm tracking-wide shadow-lg hover:bg-brand-green-dark hover:shadow-brand-green/20 transition-all active:scale-[0.98] flex items-center justify-center space-x-2"
              >
                <span>{t.hero.submitSearch}</span>
                <Search className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">
                {language === 'zh' ? '快速越野目的地通道：' : 'Quick Adventure Centers:'}
              </span>
              <div className="flex space-x-2.5">
                {quickCategories.map((cat, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedRegion(cat.region);
                      triggerSearch(cat.region, '', '');
                    }}
                    className="flex-1 flex items-center space-x-2 p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 active:scale-95 transition-all text-left outline-none"
                  >
                    <img 
                      src={cat.image} 
                      alt={cat.name} 
                      className="h-8 w-8 rounded-lg object-cover shadow-sm bg-slate-200"
                    />
                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold text-brand-green leading-none truncate">{cat.name}</p>
                      <span className="text-[8px] text-slate-400 font-mono block mt-0.5">{language === 'zh' ? '查看全部' : 'View All'}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
}
