'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, ArrowRight, Shield, CheckCircle2, Sun, Star, ChevronRight } from 'lucide-react';
import Hero from '@/components/Hero';
import LiveWeatherWidget from '@/components/LiveWeatherWidget';
import TourCard from '@/components/TourCard';
import { TOURS_DATA, BLOGS_DATA } from '@/data/toursData';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function HomeView() {
  const { language } = useLanguage();
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const featuredTours = TOURS_DATA.slice(0, 3);

  const testimonialsList = [
    {
      quote: language === 'zh' 
        ? "这是我经历过组织最专业的高海拔探险！对氧气管理、K2大本营紧急通讯体系以及向导能力的严格标准令人非常安心。乌尔都卡斯大本营刚出炉的精酿热面包更是这辈子最美味的难忘体验！"
        : "The most thoroughly organized high-altitude expedition I have ever witnessed. The strict standards for oxygen, satellite check-ins at K2 Base Camp, and the guide competency were remarkable. The fresh-baked hot bread at Urdukas camp was a culinary masterpiece!",
      author: language === 'zh' ? "Dr. Aris Thorne" : "Dr. Aris Thorne",
      tour: "K2 Base Camp & Concordia",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80",
      rating: 5
    },
    {
      quote: language === 'zh' 
        ? "相比很多外包中介，Northbound真正属于巴基斯坦本土团队。他们对吉尔吉特-巴尔蒂斯坦地理气象的洞察力救了我们的行程，成功避开了巴布萨尔山口的大雪暴。强烈推荐给渴望真正品质探险的旅行者。"
        : "Northbound are the authentic sons and daughters of Gilgit-Baltistan. Their deep local knowledge of weather patterns around Babusar Pass saved our timeline when an unseasonal snowstorm hit. Highly recommended for genuine adventure seekers.",
      author: language === 'zh' ? "Elena Rostova" : "Elena Rostova",
      tour: "Hunza Autumn Cultural Trail",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
      rating: 5
    },
    {
      quote: language === 'zh' 
        ? "对背夫薪酬和装备安全的绝对执着让人敬佩。在海拔4800米看到我们的挑夫拥有合脚的高山靴与丰盛餐食，才明白什么是真正的责任感探险机构。"
        : "Their strict adherence to fair porter wages and proper gear warmed my heart. Seeing our high-altitude staff equipped with real mountaineering boots and warm meals at 4,800m showed true ethical leadership.",
      author: language === 'zh' ? "Kenji Takahashi" : "Kenji Takahashi",
      tour: "Rakaposhi Basecamp Sanctuary",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
      rating: 5
    }
  ];

  return (
    <motion.div
      key="home-viewport"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-16 pb-20 overflow-x-hidden"
    >
      {/* Hero Banner Component */}
      <Hero />

      {/* Weather Stats Ribbon Bar */}
      <LiveWeatherWidget />

      {/* Featured Expeditions Segment */}
      <div id="tours-catalog-root" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block mb-1">
              Adventure Catalogs
            </span>
            <h2 className="font-display font-black text-3xl text-brand-green relative inline-block">
              Most Renowned Journeys
              <span className="absolute bottom-[-6px] left-0 h-1 w-20 bg-brand-apricot rounded-full" />
            </h2>
            <p className="text-sm text-slate-500 mt-3.5 font-sans">
              Our signature, fully-supported treks and cultural adventures mapped out by legendary local pathfinders.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredTours.map((tour) => (
            <div key={tour.id}>
              <TourCard tour={tour} />
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us & Accolades */}
      <div className="bg-brand-green text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 transform -translate-x-10 -translate-y-10 opacity-5 pointer-events-none">
          <Compass className="h-96 w-96 text-white" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block">
              Why Northbound Tours
            </span>
            <h2 className="font-display font-black text-3xl md:text-4xl leading-tight">
              Crafting Elevated Mountaineering Experiences Since 2012
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans">
              We aren't a digital agency proxy; we are indigenous sons and daughters of Gilgit-Baltistan. Ours is the blood and sweat that coordinates Base Camp paths each and every season. We treat our clients, our landscapes, and our porters with absolute safety, integrity, and respect.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                id="why-choose-us-contact-btn"
                className="custom-button-action bg-brand-apricot hover:bg-brand-apricot-dark text-slate-900 font-display font-bold text-sm px-6 py-3 rounded-xl transition-all cursor-pointer inline-flex items-center space-x-2"
              >
                <span>Meet Our Guides</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* ACC 1 */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-xl bg-brand-apricot/20 text-brand-apricot flex items-center justify-center">
                <Shield className="h-5 w-5" />
              </div>
              <h4 className="font-display font-bold text-lg">Absolute Safety Mandate</h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Every expedition carries redundant satellite messengers, top-tier medical oxygen tanks, and advanced custom altitude medication matrices.
              </p>
            </div>

            {/* ACC 2 */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-xl bg-brand-apricot/20 text-brand-apricot flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <h4 className="font-display font-bold text-lg">Strict Fair Porter Wages</h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                As standard members of IPPG, we guarantee double-average wages, fully comprehensive medical insurance, and strict 15kg load caps for our mountain porters.
              </p>
            </div>

            {/* ACC 3 */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-xl bg-brand-apricot/20 text-brand-apricot flex items-center justify-center">
                <Sun className="h-5 w-5" />
              </div>
              <h4 className="font-display font-bold text-lg">100% Guaranteed Departures</h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                No bait and switch. Once you book, your departures are fully committed. We coordinate alternative pathways if Babusar gets snowy.
              </p>
            </div>

            {/* ACC 4 */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-xl bg-brand-apricot/20 text-brand-apricot flex items-center justify-center">
                <Compass className="h-5 w-5" />
              </div>
              <h4 className="font-display font-bold text-lg">Curated Epicurean Menus</h4>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                No freeze-dried pre-packed food. Our professional mountain cooks bake fresh bread, delicious Balti chicken karahi, and fresh apricot pies at Urdukas camp (4,130m).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Travel Testimonial Slider */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col items-center text-center max-w-4xl mx-auto border border-slate-200">
          <div className="absolute top-4 left-4 text-emerald-100 font-serif text-8xl font-bold select-none leading-none pointer-events-none opacity-30">
            “
          </div>

          <span className="text-xs font-mono font-extrabold text-brand-apricot uppercase tracking-wide block mb-3">
            Guest Retrospectives
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonialIdx}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="space-y-4 max-w-3xl relative z-10"
            >
              <p className="text-slate-700 italic font-medium leading-relaxed font-sans text-sm md:text-base">
                &quot;{testimonialsList[activeTestimonialIdx].quote}&quot;
              </p>

              <div className="flex items-center justify-center space-x-1 text-amber-500 py-1">
                {[...Array(testimonialsList[activeTestimonialIdx].rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-450" />
                ))}
              </div>

              <div className="flex flex-col items-center">
                <img
                  src={testimonialsList[activeTestimonialIdx].avatar}
                  alt={testimonialsList[activeTestimonialIdx].author}
                  className="h-12 w-12 rounded-full object-cover shadow-md mb-2 ring-2 ring-brand-green/10"
                  referrerPolicy="no-referrer"
                />
                <h5 className="font-display font-black text-brand-green text-sm">
                  {testimonialsList[activeTestimonialIdx].author}
                </h5>
                <p className="text-[10px] uppercase font-mono text-slate-400">
                  {testimonialsList[activeTestimonialIdx].tour} Member
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Indicator bubbles */}
          <div className="flex items-center space-x-1.5 mt-8">
            {testimonialsList.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonialIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === activeTestimonialIdx ? 'w-6 bg-brand-green' : 'w-2 bg-slate-300'
                }`}
                aria-label={`Show testimonial ${idx+1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Latest Blogs Preview Section */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block mb-1">
              Climbing Diaries
            </span>
            <h2 className="font-display font-black text-2xl text-brand-green">
              Recently Published Guidebooks
            </h2>
          </div>
          <Link
            href="/blog"
            id="home-blog-trigger"
            className="text-xs font-display font-bold text-brand-green hover:text-brand-apricot flex items-center gap-1 cursor-pointer"
          >
            <span>Read all logs</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {BLOGS_DATA.slice(0, 2).map((blog) => (
            <Link 
              key={blog.id} 
              href="/blog"
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md hover:cursor-pointer transition-all flex flex-col sm:flex-row group"
            >
              <div className="h-44 sm:h-auto sm:w-2/5 shrink-0 bg-slate-100 overflow-hidden relative">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center text-[10px] font-mono text-slate-400 gap-3 mb-1">
                    <span className="uppercase text-brand-apricot font-bold">{blog.category}</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h4 className="font-display font-bolder text-brand-green text-sm md:text-base leading-snug group-hover:text-brand-apricot transition-colors line-clamp-2">
                    {blog.title}
                  </h4>
                  <p className="text-slate-500 text-xs line-clamp-2 mt-2 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>
                <span className="text-[10px] uppercase font-mono font-bold text-brand-green group-hover:text-brand-apricot mt-4 inline-flex items-center gap-1.5">
                  Read details <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
