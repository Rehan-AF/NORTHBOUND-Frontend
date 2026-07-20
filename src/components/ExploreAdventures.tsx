'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, Clock, ShieldCheck, MapPin, 
  Sparkles, CheckCircle2, Snowflake, Waves, Bird, MountainSnow
} from 'lucide-react';

import { useBooking } from './providers/BookingProvider';
import { useLanguage } from './providers/LanguageProvider';

interface ExploreAdventuresProps {
  language?: 'en' | 'zh';
  onBook?: (tourId: string, tourTitle: string) => void;
}

export default function ExploreAdventures({ language: propLanguage, onBook }: ExploreAdventuresProps = {}) {
  const { openBookingModal } = useBooking();
  const { language: contextLanguage } = useLanguage();
  const language = propLanguage || contextLanguage;
  const handleBook = onBook || openBookingModal;
  const [activeTab, setActiveTab] = useState<Record<string, 'overview' | 'highlights' | 'itinerary'>>({
    'skiing-expedition': 'overview',
    'white-water-rafting': 'overview',
    'paragliding-tour': 'overview',
    'wildlife-safari': 'overview'
  });

  const isZh = language === 'zh';

  const handleTabChange = (advId: string, tab: 'overview' | 'highlights' | 'itinerary') => {
    setActiveTab(prev => ({ ...prev, [advId]: tab }));
  };

  const copy = {
    header: {
      tag: isZh ? "极简刺激的高原体验" : "Adrenaline & Wilderness",
      title: isZh ? "探索探险：越过常规的极限之旅" : "Explore Adventures: Beyond the Ordinary",
      desc: isZh 
        ? "寻求刺激与极限体验？从纳尔塔谷的野雪滑雪到吉尔吉特河的急流漂流，再到飞跃罕萨的滑翔伞与野生生态追踪。我们在北部地区为您打造独一无二的极地探险运动。"
        : "Seeking pure adrenaline and unique wilderness experiences? From back-country skiing in Naltar to white-water rafting the Gilgit River, paragliding over Hunza, and tracking elusive wildlife. Discover Northern Pakistan's extreme edge."
    },
    adventures: [
      {
        id: 'skiing-expedition',
        title: isZh ? "高山野雪滑雪远征" : "Skiing Expedition",
        location: isZh ? "纳尔塔，纳加尔与什姆沙尔" : "Naltar, Nager & Shimshal",
        duration: "7-10 Days",
        difficulty: "Extreme",
        difficultyColor: "bg-red-500 text-white",
        price: "$1,800",
        originalPrice: "$2,200",
        bestTime: isZh ? "12月 - 3月" : "Dec to March",
        image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=1200&q=80",
        icon: <Snowflake className="h-5 w-5 text-brand-green" />,
        desc: isZh 
          ? "专为寻求原始粉雪的滑雪者设计。在巴基斯坦北部的绝密雪场体验无与伦比的深雪滑降。从纳尔塔的世界级坡道，到纳加尔的野雪潜能，再到什姆沙尔的极限高海拔挑战。"
          : "Carve untouched powder in the Karakoram. Designed for advanced skiers seeking pure back-country descents. We hit the world-class slopes of Naltar, the untamed powder of Nager, and the extreme high-altitude drops in Shimshal.",
        specs: {
          startPoint: "Gilgit (1,500m)",
          trekType: isZh ? "高海拔野雪" : "Back-Country Skiing",
        },
        highlights: [
          isZh ? "挑战世界级原始野雪坡道" : "Carve world-class, untouched deep powder slopes",
          isZh ? "纳尔塔谷绝美的高山松林滑雪环境" : "Ski through pristine alpine pine forests in Naltar",
          isZh ? "什姆沙尔极限高海拔滑雪探险" : "Extreme high-altitude descents in remote Shimshal",
          isZh ? "由资深本地高山滑雪向导全程安全保障" : "Guided by local avalanche-certified ski experts"
        ],
        itinerary: [
          { day: 1, title: isZh ? "抵达吉尔吉特与纳尔塔" : "Arrival in Gilgit & Naltar", desc: isZh ? "乘坐吉普车穿越峡谷到达纳尔塔谷，进行雪具测试与适应性训练。" : "4x4 jeep transfer to Naltar Valley. Gear check and short acclimatization runs." },
          { day: 2, title: isZh ? "纳尔塔谷林地滑雪" : "Naltar Pine Forest Runs", desc: isZh ? "在纳尔塔的主雪道与周边松林中进行热身粉雪滑降。" : "Warm up with steep runs through the magic pine forests of Naltar." },
          { day: 3, title: isZh ? "转移至纳加尔谷" : "Transfer to Nager Valley", desc: isZh ? "乘车前往纳加尔谷，探索霍帕尔冰川周边的野雪路线。" : "Drive to Nager. Scout and ski the steep bowls surrounding the Hopar Glacier." },
          { day: 4, title: isZh ? "深入什姆沙尔" : "Deep into Shimshal", desc: isZh ? "前往巴基斯坦最偏远的高海拔村落，准备极限滑降。" : "Navigate the rugged road to Shimshal, the ultimate high-altitude settlement." },
          { day: 5, title: isZh ? "什姆沙尔极限滑降" : "Shimshal Extreme Drops", desc: isZh ? "在向导带领下攀登未命名的山脊，体验超过1000米落差的粉雪直降。" : "Climb unnamed ridges for massive 1000m+ vertical drops of pure Himalayan powder." },
          { day: 6, title: isZh ? "返回吉尔吉特" : "Return to Gilgit", desc: isZh ? "结束滑雪探险，乘车返回吉尔吉特市区庆祝。" : "Conclude the ski expedition and drive back to Gilgit for a celebration dinner." }
        ]
      },
      {
        id: 'white-water-rafting',
        title: isZh ? "白水漂流体验" : "White Water Rafting",
        location: isZh ? "吉尔吉特河" : "Gilgit River",
        duration: "Half-Day / Full-Day",
        difficulty: "Moderate",
        difficultyColor: "bg-amber-500 text-white",
        price: "$150",
        originalPrice: "$200",
        bestTime: isZh ? "5月 - 9月" : "May to September",
        image: "https://media.istockphoto.com/id/1468598514/photo/whitewater-rafting-on-the-snake-river-near-jackson-wyoming.jpg?b=1&s=612x612&w=0&k=20&c=8i0AgzwbZgW_com9KAO2p35rpltBZX5ZC18KI3_0BNE=",
        icon: <Waves className="h-5 w-5 text-brand-green" />,
        desc: isZh 
          ? "在冰川融水汇聚而成的吉尔吉特河中，体验肾上腺素飙升的白水漂流。穿越壮丽的峡谷，迎战激流险滩，享受国际级的安全水上探险。"
          : "Navigate the roaring glacial meltwaters of the Gilgit River. Experience thrilling Class III & IV rapids cutting through breathtaking deep canyons, all executed with international professional safety standards.",
        specs: {
          startPoint: "Gilgit River Basin",
          trekType: isZh ? "激流探险" : "River Rapids (Class III/IV)",
        },
        highlights: [
          isZh ? "征服 III 级与 IV 级激流险滩" : "Conquer thrilling Class III and IV white-water rapids",
          isZh ? "沿途欣赏深邃幽静的峡谷美景" : "Breathtaking canyon views from the perspective of the river",
          isZh ? "配备国际顶尖水上安全设备与救生员" : "International professional safety gear and certified river guides",
          isZh ? "结合河畔烧烤的完美运动体验" : "Perfect blend of extreme sport and riverside relaxation"
        ],
        itinerary: [
          { day: 1, title: isZh ? "上午：安全培训与下水" : "Morning: Safety Briefing & Launch", desc: isZh ? "在河岸进行全面的安全防范与桨法培训，穿戴专业救生设备后下水。" : "Comprehensive shore briefing on safety and paddling techniques. Gear up and launch into the icy blue waters." },
          { day: 2, title: isZh ? "中午：挑战主激流" : "Midday: The Main Rapids", desc: isZh ? "团队协作穿过最汹涌的峡谷激流段，体验冰雪融水带来的极限刺激。" : "Teamwork is essential as we navigate the most intense sections of the deep canyon rapids." },
          { day: 3, title: isZh ? "下午：平缓水域与河畔烧烤" : "Afternoon: Calm Waters & BBQ", desc: isZh ? "在平缓水域漂浮放松，登岸后享用现烤的鳟鱼烧烤与红茶。" : "Float down the calmer sections, disembark, and enjoy a fresh riverside Trout BBQ." }
        ]
      },
      {
        id: 'paragliding-tour',
        title: isZh ? "罕萨滑翔伞之旅" : "Paragliding Tour",
        location: isZh ? "罕萨谷" : "Hunza Valley",
        duration: "2-3 Hours",
        difficulty: "Easy",
        difficultyColor: "bg-emerald-500 text-white",
        price: "$120",
        originalPrice: "$150",
        bestTime: isZh ? "5月 - 10月" : "May to October",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyIKjPo8xKvTnpArSefFhoMnr2pVSRjq2lxgQ4jgZ5LI2YzGy24LHnDw8&s=10",
        icon: <Bird className="h-5 w-5 text-brand-green" />,
        desc: isZh 
          ? "像鹰一样飞翔在罕萨河谷上空。由专业双人伞教练带飞，提供无与伦比的空中视角，将拉卡波希峰、金峰和古老的巴尔蒂特堡尽收眼底。"
          : "Take flight like an eagle over the majestic Hunza Valley. Our certified tandem pilots offer a bird's-eye view of the world’s most beautiful valley, soaring directly opposite the epic 7,788m Rakaposhi ice wall.",
        specs: {
          startPoint: "Duikar / Eagle's Nest (2,800m)",
          trekType: isZh ? "双人滑翔伞" : "Tandem Flight",
        },
        highlights: [
          isZh ? "鸟瞰罕萨河谷与卡里马巴德全景" : "Unrivaled bird's-eye views of Karimabad and the Hunza River",
          isZh ? "空中平视拉卡波希峰（7788米）与金峰" : "Fly eye-level with the monumental Rakaposhi and Golden Peak",
          isZh ? "全持有国际执照的资深双人飞行教练" : "Flown by highly experienced, internationally licensed tandem pilots",
          isZh ? "提供全程高清飞行录像" : "Includes a full video recording of your epic flight"
        ],
        itinerary: [
          { day: 1, title: isZh ? "起飞前：鹰巢山顶准备" : "Pre-Flight: Duikar Eagle's Nest", desc: isZh ? "乘车前往杜伊卡（鹰巢）起飞坪，听取教练的安全指导并穿戴安全座带。" : "Drive up to the Duikar launch site. Receive a safety briefing from your pilot and strap into the tandem harness." },
          { day: 2, title: isZh ? "空中：20-30分钟飞行" : "The Flight: 20-30 Minutes in the Air", desc: isZh ? "随风起飞，在罕萨谷上空盘旋，享受失重感与震撼的高山全景。" : "Catch the thermal winds and take off. Soar gracefully over the valley floor, admiring Baltit Fort from the sky." },
          { day: 3, title: isZh ? "降落：罕萨河谷底部" : "Landing: Valley Floor", desc: isZh ? "在指定的河谷平原安全软着陆，结束完美的飞行体验。" : "Execute a smooth, soft landing in the designated drop zone near the river." }
        ]
      },
      {
        id: 'mountain-biking',
        title: isZh ? "高山自行车骑行" : "Mountain Biking",
        location: isZh ? "喀喇昆仑公路" : "Karakoram Highway",
        duration: "7-10 Days",
        difficulty: "Strenuous",
        difficultyColor: "bg-rose-500 text-white",
        price: "$1,200",
        originalPrice: "$1,500",
        bestTime: isZh ? "5月 - 10月" : "May to October",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfzJE-8WL0jb-h-O09BFVABmrGKELSFtBKrXOPBnGHieWppv2H2lm2fRcg&s=10",
        icon: <MountainSnow className="h-5 w-5 text-brand-green" />,
        desc: isZh 
          ? "沿着世界上最高的国际公路——喀喇昆仑公路骑行。这不仅是对体力的极限挑战，更是穿行于巍峨雪山与深邃峡谷间的灵魂之旅。从吉尔吉特一路骑行至中巴边境的红其拉甫山口（4693米）。"
          : "Pedal the legendary Karakoram Highway (KKH), the highest paved international road in the world. An epic test of endurance winding through towering peaks and dramatic gorges, culminating at the 4,693m Khunjerab Pass at the China-Pakistan border.",
        specs: {
          startPoint: "Gilgit City",
          trekType: isZh ? "高海拔公路骑行" : "High-Altitude Cycling",
        },
        highlights: [
          isZh ? "挑战4693米的红其拉甫山口" : "Conquer the 4,693m Khunjerab Pass by bike",
          isZh ? "沿途饱览世界屋脊的壮丽风光" : "Cycle alongside massive glaciers and 7,000m peaks",
          isZh ? "全程配备专业的后勤保障与救援车辆" : "Full mechanical support and backup vehicle accompanying you",
          isZh ? "深入帕苏和罕萨，体验当地淳朴风情" : "Camp and lodge in the legendary Hunza and Passu villages"
        ],
        itinerary: [
          { day: 1, title: isZh ? "吉尔吉特出发" : "Start from Gilgit", desc: isZh ? "在吉尔吉特进行车辆调试与热身骑行，随后向北进发。" : "Bike setup and a shakedown ride in Gilgit before heading North on the KKH." },
          { day: 2, title: isZh ? "骑行至罕萨" : "Cycle to Hunza", desc: isZh ? "迎着拉卡波希峰的壮丽雪景，经过长途爬坡抵达卡里马巴德。" : "A strenuous day of climbing towards Karimabad, motivated by views of Rakaposhi." },
          { day: 3, title: isZh ? "帕苏锥形峰" : "Passu Cones", desc: isZh ? "骑行穿过阿塔巴德湖，抵达极具视觉冲击力的帕苏锥形峰群。" : "Cycle alongside the turquoise waters of Attabad Lake to the jagged Passu Cones." },
          { day: 4, title: isZh ? "抵达苏斯特" : "Sost Border Town", desc: isZh ? "继续北上，进入红其拉甫国家公园边缘的边境小镇苏斯特。" : "Push further north into the stark, dry landscapes of the upper Hunza valley towards Sost." },
          { day: 5, title: isZh ? "登顶红其拉甫" : "Summit Khunjerab Pass", desc: isZh ? "终极挑战，高海拔连续爬坡抵达4693米的中巴边境线。" : "The ultimate high-altitude climb to the 4,693m border with China. Celebrate your epic achievement!" }
        ]
      }
    ]
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen space-y-12 animate-fade-in pb-24">
      {/* HEADER SECTION */}
      <div className="text-center space-y-4 max-w-3xl mx-auto px-4 mt-8">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest text-brand-apricot font-extrabold bg-brand-apricot/10 px-3 py-1.5 rounded-full border border-brand-apricot/20"
        >
          <Compass className="h-3.5 w-3.5" />
          {copy.header.tag}
        </motion.span>
        
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight"
        >
          {copy.header.title}
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 font-sans leading-relaxed text-sm max-w-2xl mx-auto"
        >
          {copy.header.desc}
        </motion.p>
      </div>

      {/* PRODUCTS GRID */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <AnimatePresence>
            {copy.adventures.map((adv, idx) => {
              const currentActiveTab = activeTab[adv.id] || 'overview';
              
              return (
                <motion.div
                  key={adv.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-100 flex flex-col group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative shadow-md"
                >
                  {/* Image Header */}
                  <div className="relative h-64 overflow-hidden shrink-0">
                    <img 
                      src={adv.image} 
                      alt={adv.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent opacity-80" />
                    
                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-[10px] font-bold uppercase font-mono flex items-center gap-1.5 border border-white/10">
                        <Clock className="h-3 w-3 text-brand-apricot" />
                        {adv.duration}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-white text-[10px] font-extrabold uppercase font-mono tracking-wider shadow-sm ${adv.difficultyColor}`}>
                        {adv.difficulty}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 space-y-1.5 text-white">
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-brand-apricot font-extrabold tracking-wider uppercase bg-brand-apricot/10 border border-brand-apricot/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                        <MapPin className="h-3 w-3 text-brand-apricot" />
                        {adv.location}
                      </span>
                      <h3 className="font-display font-black text-xl md:text-2xl leading-tight">
                        {adv.title}
                      </h3>
                    </div>
                  </div>

                  {/* Quick Info Grid Bar */}
                  <div className="grid grid-cols-2 border-b border-slate-100 bg-slate-50 py-3 text-center text-xs font-mono">
                    <div className="border-r border-slate-200/60">
                      <span className="text-[10px] text-slate-400 block font-sans font-medium">{isZh ? "最佳季节" : "Best Season"}</span>
                      <span className="font-bold text-slate-700">{adv.bestTime}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-sans font-medium">{isZh ? "体验费用" : "Intro Price"}</span>
                      <span className="font-bold text-brand-green text-sm">{adv.price}</span>
                    </div>
                  </div>

                  {/* Interactive Navigation Tabs */}
                  <div className="flex border-b border-slate-100 text-xs text-slate-500 font-mono overflow-x-auto shrink-0 scrollbar-none">
                    {[
                      { id: 'overview', label: isZh ? "项目概述" : "Overview" },
                      { id: 'highlights', label: isZh ? "核心亮点" : "Highlights" },
                      { id: 'itinerary', label: isZh ? "体验流程" : "Timeline" }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => handleTabChange(adv.id, tab.id as any)}
                        className={`flex-1 min-w-[90px] py-3.5 text-center font-bold tracking-tight border-b-2 transition-all cursor-pointer ${
                          currentActiveTab === tab.id
                            ? 'border-brand-green text-brand-green bg-brand-green/[0.02]'
                            : 'border-transparent hover:text-slate-800 hover:bg-slate-50/50'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Window Content Container */}
                  <div className="p-6 flex-grow flex flex-col overflow-y-auto max-h-[360px] min-h-[280px] scrollbar-thin scrollbar-thumb-slate-200">
                    <AnimatePresence mode="wait">
                      
                      {/* TAB: OVERVIEW & SPECS */}
                      {currentActiveTab === 'overview' && (
                        <motion.div
                          key="overview"
                          initial={{ opacity: 0, x: 5 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4 flex-grow flex flex-col justify-between"
                        >
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                            {adv.desc}
                          </p>

                          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-50 mt-4 text-[11px] text-slate-500 bg-slate-50/50 p-3 rounded-xl">
                            <div>
                              <span className="font-semibold block text-slate-400 font-sans mb-0.5">{isZh ? "集合地点" : "Start Point"}</span>
                              <span className="text-slate-700 font-semibold font-mono">{adv.specs.startPoint}</span>
                            </div>
                            <div>
                              <span className="font-semibold block text-slate-400 font-sans mb-0.5">{isZh ? "活动类型" : "Activity Type"}</span>
                              <span className="text-slate-700 font-semibold font-sans">{adv.specs.trekType}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* TAB: HIGHLIGHTS */}
                      {currentActiveTab === 'highlights' && (
                        <motion.div
                          key="highlights"
                          initial={{ opacity: 0, x: 5 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4"
                        >
                          <ul className="space-y-3">
                            {adv.highlights.map((highlight, index) => (
                              <li key={index} className="flex items-start space-x-2 text-xs text-slate-700 leading-normal">
                                <CheckCircle2 className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}

                      {/* TAB: TIMELINE ITINERARY */}
                      {currentActiveTab === 'itinerary' && (
                        <motion.div
                          key="itinerary"
                          initial={{ opacity: 0, x: 5 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4"
                        >
                          <div className="relative border-l-2 border-brand-green/20 pl-4 ml-2.5 py-1 space-y-6">
                            {adv.itinerary.map((item, idx) => (
                              <div key={idx} className="relative">
                                <span className="absolute -left-[27px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white border-2 border-brand-green shadow-sm">
                                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" />
                                </span>
                                
                                <div className="space-y-1">
                                  <span className="inline-block px-2 py-0.5 rounded bg-brand-green/10 text-[9px] font-black text-brand-green font-mono uppercase">
                                    {isZh ? `步骤 ${item.day}` : `Phase ${item.day}`}
                                  </span>
                                  <h4 className="text-xs font-bold text-slate-800 font-sans leading-tight">
                                    {item.title}
                                  </h4>
                                  <p className="text-[11px] text-slate-500 font-sans leading-relaxed">
                                    {item.desc}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Card CTA Footer Actions */}
                  <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between shrink-0">
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-450 font-mono line-through tracking-wider block">
                        {adv.originalPrice}
                      </span>
                      <span className="font-display font-black text-xl text-brand-green">
                        {adv.price} <span className="text-[10px] font-bold text-slate-400 font-mono">/ {isZh ? "人起" : "PAX"}</span>
                      </span>
                    </div>
                    <button
                      onClick={() => handleBook(adv.id, adv.title)}
                      className="px-5 py-2.5 rounded-xl bg-brand-apricot text-white font-display text-xs font-black shadow-md hover:bg-brand-apricot-dark transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-brand-apricot/15"
                    >
                      <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                      <span>{isZh ? "预订探险" : "Book Adventure"}</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* COMPREHENSIVE SAFETY ASSURANCE CALLOUT CARD */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-10 rounded-3xl bg-brand-green text-white relative overflow-hidden shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-8 mt-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-20 -translate-y-20 blur-2xl pointer-events-none" />
          
          <div className="space-y-4 max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest bg-white/10 px-2.5 py-1 rounded-full text-brand-apricot font-extrabold border border-white/5">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-apricot" />
              {isZh ? "北行探险极地运动安全规范" : "Extreme Sports Safety Standard"}
            </span>
            <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight leading-tight">
              {isZh ? "挑战极限，安全至上" : "Push Limits, Safely."}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
              {isZh 
                ? "不论是高海拔野雪还是白水漂流，我们提供无妥协的国际级安全保障。您的向导均持有对应项目的国际认证执照与急救资质。"
                : "Whether carving deep powder or navigating class IV rapids, we provide uncompromising international safety standards. All our guides hold sport-specific global certifications and alpine first-responder qualifications."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                isZh ? "国际执照认证向导" : "Internationally Certified Guides",
                isZh ? "全天候紧急直升机救援预案" : "24/7 Helicopter Rescue Protocol",
                isZh ? "专业级高强度运动护具" : "Professional-Grade Safety Gear",
                isZh ? "出发前严格的安全及技能培训" : "Mandatory Pre-Activity Training"
              ].map((pt, index) => (
                <div key={index} className="flex items-start space-x-2 text-xs text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-brand-apricot shrink-0 mt-0.5 animate-pulse" />
                  <span className="leading-snug">{pt}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 shrink-0 relative z-10">
            <a
              href="https://wa.me/923455544099"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white text-brand-green hover:bg-slate-100 transition-all font-display font-black text-xs text-center shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              {isZh ? "咨询极限运动专家" : "Consult Adventure Expert"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
