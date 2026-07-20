'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, MountainSnow, Waves, Bird, ArrowRight, Calendar, Activity } from 'lucide-react';

export type AdrenalineType = 'skiing' | 'rafting' | 'paragliding';

import { useBooking } from './providers/BookingProvider';
import { useLanguage } from './providers/LanguageProvider';

interface AdrenalineAdventuresProps {
  type?: AdrenalineType;
  onBook?: (id: string, title: string) => void;
  language?: 'en' | 'zh';
}

const DATA = {
  skiing: {
    hero: {
      title: "Carve the Karakoram: Backcountry Skiing & Freeriding in Gilgit-Baltistan",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=2000&q=80",
      theme: "bg-brand-green",
      accent: "text-brand-apricot",
      bgAccent: "bg-brand-apricot text-white",
      icon: MountainSnow
    },
    destinations: "Naltar Valley, Rattu (Astore), Malam Jabba & Hunza/Gojal",
    stats: {
      skill: "Advanced / Expert",
      season: "January - March",
      equipment: "Ski passes, local 4x4, emergency beacons, avalanche gear"
    },
    itinerary: [
      { day: 1, title: "Islamabad to Gilgit & Naltar", desc: "Fly Islamabad to Gilgit. Private 4x4 transport transfer to Naltar Valley." },
      { day: 2, title: "Naltar Powder Slopes", desc: "Skiing Naltar’s deep powder slopes, using the ski chairlift, and cozying up in a mountain lodge." },
      { day: 3, title: "Naltar Freeride", desc: "Continue exploring Naltar's backcountry and pine forest runs." },
      { day: 4, title: "Rattu Extreme Backcountry", desc: "Drive to Rattu in Astore Valley for extreme off-piste backcountry skiing." },
      { day: 5, title: "Return to Gilgit", desc: "Return to Gilgit for departure." }
    ]
  },
  rafting: {
    hero: {
      title: "Ride the Glacier Melt: White-Water Rafting on the Rivers of Gilgit-Baltistan",
      image: "https://images.unsplash.com/photo-1532614338840-ab30cf10ed36?auto=format&fit=crop&w=2000&q=80",
      theme: "bg-brand-green",
      accent: "text-brand-apricot",
      bgAccent: "bg-brand-apricot text-white",
      icon: Waves
    },
    destinations: "Indus River (Skardu/Chilas gorge), Hunza River, Gilgit River",
    stats: {
      skill: "Moderate to High",
      season: "May - September",
      equipment: "Dry-suits, PFDs, helmets, internationally certified rafts"
    },
    itinerary: [
      { day: 1, title: "Skardu Arrival & Training", desc: "Arrive in Skardu. Safety briefing, dry-suit fitting, and calm-water paddling practice near Katpana." },
      { day: 2, title: "Indus River Gorge (Grade III-IV)", desc: "Conquering Grade III-IV rapids in the lower Indus River Gorge with certified swift-water rescue safety guides." },
      { day: 3, title: "Hunza River Rapids", desc: "Drive to Hunza. High-action rafting down the glacial currents of the Hunza River ending near the valley gates." },
      { day: 4, title: "Return to Gilgit", desc: "Return drive via the Karakoram Highway to Gilgit for departure." }
    ]
  },
  paragliding: {
    hero: {
      title: "Fly with the Eagles: Thermal Soaring Over the Karakoram Peaks",
      image: "https://images.unsplash.com/photo-1521685370213-df8103c81729?auto=format&fit=crop&w=2000&q=80",
      theme: "bg-brand-green",
      accent: "text-brand-apricot",
      bgAccent: "bg-brand-apricot text-white",
      icon: Bird
    },
    destinations: "Duikar Viewpoint (Hunza), Karimabad Valley launchpads, Skardu Valley flight zones",
    stats: {
      skill: "Beginner (Tandem) / Expert (Solo)",
      season: "May - October",
      equipment: "Tandem wing, harness, helmets, reserve parachutes"
    },
    itinerary: [
      { day: 1, title: "Arrival in Hunza & Orientation", desc: "Arrive in Hunza. Travel to Duikar Viewpoint (2,800m). Evening sunset orientation flight briefing." },
      { day: 2, title: "The Big Launch", desc: "Tandem cross-country flight launching from Duikar, thermal soaring directly past the rock faces of Ultar Sar and Ladyfinger Peak, landing safely in Karimabad fields." },
      { day: 3, title: "Attabad Lake Flight", desc: "Morning flight over the turquoise expanse of Attabad Lake. Afternoon departure via KKH." }
    ]
  }
};

export default function AdrenalineAdventures({ type = 'skiing', onBook, language: propLanguage }: AdrenalineAdventuresProps = {}) {
  const { openBookingModal } = useBooking();
  const { language: contextLanguage } = useLanguage();
  const language = propLanguage || contextLanguage;
  const handleBook = onBook || openBookingModal;

  const content = DATA[type];
  const Icon = content.hero.icon;

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans pb-24">
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={content.hero.image} alt={content.hero.title} className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-5xl mx-auto px-4 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-black/20 backdrop-blur-md mb-6 ${content.hero.accent}`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-xs font-mono tracking-widest font-bold uppercase">Gilgit-Baltistan</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-black text-white leading-tight tracking-tight mb-6"
          >
            {content.hero.title}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto"
          >
            Core Destinations: {content.destinations}
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Itinerary */}
        <div className="lg:col-span-8 space-y-12">
          <div>
            <h2 className="text-3xl font-display font-black text-brand-green mb-8 border-b border-slate-200 pb-4">
              Expedition Itinerary
            </h2>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-brand-green/20 before:to-transparent">
              {content.itinerary.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 bg-brand-green text-white shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <span className={`text-sm font-bold ${content.hero.accent}`}>{item.day}</span>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white border border-slate-100 hover:border-brand-green/20 hover:shadow-md transition-all">
                    <h3 className="font-display font-bold text-lg text-brand-green mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Data Card */}
        <div className="lg:col-span-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-200 shadow-sm rounded-3xl p-8 sticky top-32"
          >
            <h3 className="text-xl font-display font-bold text-brand-green mb-6">Expedition Details</h3>
            
            <div className="space-y-6 mb-8">
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-full bg-brand-apricot/10 flex items-center justify-center shrink-0 ${content.hero.accent}`}>
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Required Skill Level</p>
                  <p className="text-sm font-medium text-slate-800">{content.stats.skill}</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-full bg-brand-apricot/10 flex items-center justify-center shrink-0 ${content.hero.accent}`}>
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Best Season</p>
                  <p className="text-sm font-medium text-slate-800">{content.stats.season}</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-full bg-brand-apricot/10 flex items-center justify-center shrink-0 ${content.hero.accent}`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Safety Equipment Provided</p>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">{content.stats.equipment}</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => handleBook(`adrenaline-${type}`, content.hero.title)}
              className={`w-full py-4 rounded-xl font-display font-bold text-white flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] ${content.hero.bgAccent} hover:bg-brand-apricot-dark`}
            >
              Book Adventure Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
