'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Sun } from 'lucide-react';
import TourCard from '@/components/TourCard';
import { TOURS_DATA } from '@/data/toursData';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function DestinationsView() {
  const { language } = useLanguage();
  const [destinationTab, setDestinationTab] = useState<'Skardu' | 'Hunza' | 'Gilgit'>('Skardu');

  const filteredTours = TOURS_DATA.filter((t) => t.region === destinationTab);

  return (
    <motion.div
      key="destinations-viewport"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="py-16 bg-slate-50 min-h-screen"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 animate-fade-in-up">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block mb-2">
            Region Centers
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-brand-green">
            Choose Your Adventure Center
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 font-sans">
            Northern Pakistan is cataloged historically by three magnificent high mountain sectors. Toggle the sub-tabs below to inspect maps, local weather conditions, and active rosters.
          </p>
        </div>

        {/* Categories Tab selectors */}
        <div className="flex items-center justify-center space-x-1 sm:space-x-3 max-w-lg mx-auto bg-slate-200 p-1.5 rounded-2xl border border-slate-300">
          {(['Skardu', 'Hunza', 'Gilgit'] as const).map((reg) => (
            <button
              key={reg}
              id={`destinations-tab-${reg}`}
              onClick={() => setDestinationTab(reg)}
              className={`flex-1 text-center py-2.5 rounded-xl text-xs md:text-sm font-display font-bold transition-all outline-none cursor-pointer ${
                destinationTab === reg 
                  ? 'bg-brand-green text-white shadow-md font-extrabold' 
                  : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100/50'
              }`}
            >
              {reg} (Baltistan)
            </button>
          ))}
        </div>

        {/* Sub-tab view panel details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center space-x-1 bg-brand-apricot text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                <MapPin className="h-3 w-3" />
                <span>{destinationTab} Center</span>
              </span>
              <span className="text-[10px] font-mono uppercase bg-slate-100 px-3 py-1 rounded-full text-slate-500 font-bold flex items-center gap-1">
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                Altitude base: {destinationTab === 'Skardu' ? '2,230m' : destinationTab === 'Hunza' ? '2,438m' : '1,500m'}
              </span>
            </div>

            <h3 className="font-display font-black text-2xl sm:text-3xl text-brand-green">
              {destinationTab === 'Skardu' && 'Skardu: Kingdom of Granite Pyramids'}
              {destinationTab === 'Hunza' && 'Hunza: Valley of Progressive longevity'}
              {destinationTab === 'Gilgit' && 'Gilgit: Sentinel of Nanga Parbat'}
            </h3>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
              {destinationTab === 'Skardu' && 'Skardu sits at the confluence of the Indus and Shigar Rivers. It is the absolute gate terminal for trekkers targeting the high Karakoram peaks, including K2, Broad Peak, and Gasherbrum. Surrounded by the Cold Desert of Katpana and tranquil lakes, it mixes Tibetan-Balti culture with wild, vertical scale.'}
              {destinationTab === 'Hunza' && 'Hunza is a progressive valley celebrated for its organic fields, spectacular literacy ratios, and welcoming people. Marked by UNESCO-listed castles, turquoise Attabad cruise tracks, and the iconic cathedral-like Passu Cones, Hunza offers the ultimate mix of comfortable culture and Alpine vistas.'}
              {destinationTab === 'Gilgit' && 'Gilgit is the ancient hub of Silk Road trade, bordered by the raging Hunza and Gilgit Rivers. It acts as the tactical base camp launchpad for Nanga Parbat (the world’s 9th highest peak) and the serene, pine-forested meadows of the Fairy Pastures.'}
            </p>

            <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl text-xs font-sans">
              <div>
                <span className="text-[10px] text-slate-400 block font-mono font-bold uppercase">Best season</span>
                <span className="font-bold text-slate-800">
                  {destinationTab === 'Skardu' ? 'June to September' : destinationTab === 'Hunza' ? 'April to November' : 'May to October'}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-mono font-bold uppercase">Key peaks visible</span>
                <span className="font-bold text-slate-800">
                  {destinationTab === 'Skardu' ? 'K2, Masherbrum' : destinationTab === 'Hunza' ? 'Rakaposhi, Golden, Spantik' : 'Nanga Parbat'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={
                destinationTab === 'Skardu' 
                  ? 'https://images.unsplash.com/photo-1549880181-56a44cf8a4a1?auto=format&fit=crop&w=800&q=80' 
                  : destinationTab === 'Hunza' 
                    ? 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80' 
                    : 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80'
              }
              alt={destinationTab}
              className="rounded-2xl h-80 w-full object-cover shadow-md"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Specific Tours Grid for this active sector */}
        <div className="space-y-6">
          <h4 className="font-display font-extrabold text-brand-green text-xl">
            Active Catalog Treks in {destinationTab} Sector
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <div key={tour.id}>
                <TourCard tour={tour} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
