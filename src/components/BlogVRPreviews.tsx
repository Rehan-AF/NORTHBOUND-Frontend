'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Hotspot {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  label: string;
  description: string;
}

interface VRPreviewLocation {
  id: string;
  title: string;
  location: string;
  feature: string;
  elevation: string;
  coordinates: string;
  image: string;
  arCapability: string;
  hotspots: Hotspot[];
}

const VR_LOCATIONS: VRPreviewLocation[] = [
  {
    id: 'hunza-valley',
    title: "360° Eagle’s Eye View over Hunza Valley",
    location: "Duikar Viewpoint & Karimabad",
    feature: "360° Panorama of Rakaposhi, Ladyfinger Peak, and Altit Fort.",
    elevation: "2,935m",
    coordinates: "36.3333° N, 74.6500° E",
    image: "https://images.unsplash.com/photo-1596464148416-e0916276a9f5?w=1200&auto=format&fit=crop&q=80",
    arCapability: "3D AR Model of Hunza Valley terrain.",
    hotspots: [
      { id: 'rakaposhi', x: 25, y: 40, label: "Rakaposhi Peak", description: "7,788m - 27th highest in the world." },
      { id: 'ladyfinger', x: 70, y: 35, label: "Ladyfinger Peak", description: "6,000m distinctive rock spire." },
      { id: 'altit', x: 50, y: 75, label: "Altit Fort", description: "1,100-year-old ancient fort." }
    ]
  },
  {
    id: 'k2-concordia',
    title: "Virtual Base Camp Walkthrough: Concordia & K2",
    location: "Baltoro Glacier, Skardu Region",
    feature: "Interactive 360° tour inside a expedition dome tent at 4,600m under K2.",
    elevation: "4,600m",
    coordinates: "35.7333° N, 76.5167° E",
    image: "https://media.istockphoto.com/id/489640092/photo/mt-k2-reflection.jpg?b=1&s=612x612&w=0&k=20&c=Mf-DswyHJB3JJtz-WyaNdlH9P_shrSaC-K6sd7_T3q8=",
    arCapability: "3D AR Model of K2 Base Camp terrain.",
    hotspots: [
      { id: 'k2-peak', x: 50, y: 30, label: "K2 Abruzzi Spur Route", description: "8,611m - The Savage Mountain." },
      { id: 'tent', x: 30, y: 75, label: "Expedition Tent", description: "High-altitude extreme weather dome." },
      { id: 'starlink', x: 80, y: 80, label: "Starlink Dish", description: "Remote satellite internet setup." }
    ]
  },
  {
    id: 'fairy-meadows',
    title: "360° Alpine Sunset Preview: Fairy Meadows",
    location: "Diamer Region (Nanga Parbat Base)",
    feature: "Immersive dusk panorama of wooden cabins, bonfires, and the 8,126m face of Nanga Parbat.",
    elevation: "3,300m",
    coordinates: "35.3853° N, 74.5786° E",
    image: "https://plus.unsplash.com/premium_photo-1697729680546-2ef72b3073e9?w=1200&auto=format&fit=crop&q=60",
    arCapability: "3D AR Model of Nanga Parbat face.",
    hotspots: [
      { id: 'nanga', x: 50, y: 25, label: "Nanga Parbat", description: "8,126m - Killer Mountain face." },
      { id: 'cabin', x: 20, y: 70, label: "Wooden Cabin", description: "Traditional pine wood lodge." },
      { id: 'bonfire', x: 75, y: 85, label: "Bonfire Pit", description: "Evening gathering spot." }
    ]
  }
];

const IconVR = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 14v-3a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3"/>
    <path d="M22 14v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2"/>
    <path d="M12 11h.01"/>
    <path d="M8 14h8"/>
  </svg>
);

const IconMobile = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
    <line x1="12" y1="18" x2="12.01" y2="18"/>
  </svg>
);

const Icon360 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
  </svg>
);

const IconMapPin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const IconMountain = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m8 3 4 8 5-5 5 15H2L8 3z"/>
  </svg>
);

export default function BlogVRPreviews() {
  const [activeLocIndex, setActiveLocIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  
  const activeLoc = VR_LOCATIONS[activeLocIndex];

  return (
    <div className="bg-slate-950 rounded-3xl p-6 md:p-8 border border-slate-800 shadow-2xl my-12 font-sans overflow-hidden">
      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="text-3xl font-display font-black text-white mb-3 tracking-tight">Step Into the Wild: AR/VR Trek Previews</h2>
        <p className="text-slate-400 text-sm leading-relaxed">
          Preview trails, camps, and viewpoints in full 360° or Augmented Reality directly on your mobile device before booking. Experience true immersion.
        </p>
      </div>

      {/* Main Virtual Viewport Window */}
      <div className="relative w-full aspect-[4/3] md:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 shadow-inner group">
        <img 
          src={activeLoc.image} 
          alt={activeLoc.title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110 ease-linear opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent"></div>
        
        {/* Floating UI Control Badges */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2 justify-between items-start pointer-events-none">
          <div className="flex gap-2">
            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 text-white text-[10px] font-bold font-mono tracking-widest uppercase px-3 py-1.5 rounded-lg flex items-center gap-2 pointer-events-auto cursor-pointer hover:bg-brand-apricot hover:text-slate-950 transition-colors">
              <IconVR /> Enter WebVR
            </div>
            <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 text-white text-[10px] font-bold font-mono tracking-widest uppercase px-3 py-1.5 rounded-lg flex items-center gap-2 pointer-events-auto cursor-pointer hover:bg-brand-apricot hover:text-slate-950 transition-colors">
              <IconMobile /> Launch AR Terrain
            </div>
          </div>
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 text-white text-[10px] font-bold font-mono tracking-widest uppercase px-3 py-1.5 rounded-lg flex items-center gap-2 pointer-events-auto cursor-ns-resize">
            <Icon360 /> 360° Pan / Drag
          </div>
        </div>

        {/* Overlay Badge: Elevation and Coordinates */}
        <div className="absolute bottom-4 left-4 pointer-events-none">
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 text-slate-300 text-xs font-medium px-4 py-2 rounded-xl flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-white font-bold"><IconMapPin /> {activeLoc.location}</span>
            <span className="w-1 h-1 rounded-full bg-slate-600"></span>
            <span className="flex items-center gap-1.5 text-brand-apricot"><IconMountain /> {activeLoc.elevation}</span>
            <span className="w-1 h-1 rounded-full bg-slate-600 hidden sm:block"></span>
            <span className="font-mono text-[10px] hidden sm:block">{activeLoc.coordinates}</span>
          </div>
        </div>

        {/* Interactive Hotspots */}
        <AnimatePresence>
          {activeLoc.hotspots.map((hotspot) => (
            <div 
              key={hotspot.id} 
              className="absolute" 
              style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, transform: 'translate(-50%, -50%)' }}
            >
              <div 
                className="relative group/pin cursor-pointer"
                onMouseEnter={() => setActiveHotspot(hotspot.id)}
                onMouseLeave={() => setActiveHotspot(null)}
              >
                {/* Pulsing Dot */}
                <div className="absolute inset-0 bg-brand-apricot rounded-full animate-ping opacity-75"></div>
                <div className="relative w-4 h-4 bg-brand-apricot rounded-full border-2 border-white shadow-lg z-10"></div>
                
                {/* Tooltip */}
                {activeHotspot === hotspot.id && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-2xl z-20 pointer-events-none"
                  >
                    <div className="text-white text-xs font-bold mb-1">{hotspot.label}</div>
                    <div className="text-slate-400 text-[10px] leading-tight">{hotspot.description}</div>
                    {/* Tooltip Arrow */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-slate-700"></div>
                  </motion.div>
                )}
              </div>
            </div>
          ))}
        </AnimatePresence>
      </div>

      {/* Destination Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {VR_LOCATIONS.map((loc, idx) => (
          <button
            key={loc.id}
            onClick={() => setActiveLocIndex(idx)}
            className={`text-left p-4 rounded-2xl border transition-all ${
              activeLocIndex === idx 
                ? 'bg-slate-800 border-brand-apricot shadow-lg shadow-brand-apricot/10' 
                : 'bg-slate-900 border-slate-800 hover:border-slate-600 hover:bg-slate-800/50'
            }`}
          >
            <h4 className={`font-bold text-sm mb-1 ${activeLocIndex === idx ? 'text-white' : 'text-slate-300'}`}>
              {loc.title}
            </h4>
            <p className="text-slate-500 text-[10px] font-mono uppercase tracking-wider mb-2">{loc.feature}</p>
            <div className={`text-xs ${activeLocIndex === idx ? 'text-brand-apricot' : 'text-slate-500'} flex items-center gap-1.5`}>
              <IconMobile /> {loc.arCapability}
            </div>
          </button>
        ))}
      </div>

      {/* Blog Integration CTA Banner */}
      <div className="mt-12 bg-gradient-to-r from-brand-green to-brand-green-dark rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-brand-green/50 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-display font-black text-white mb-2">Ready to Experience This in Real Life?</h3>
          <p className="text-brand-green-light/80 text-sm max-w-lg">
            We provide high-altitude expedition tents, local certified Balti guides, and full Karakoram logistics. Transform your virtual preview into reality.
          </p>
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
          <button className="bg-brand-apricot hover:bg-brand-apricot-dark text-slate-950 font-bold font-display px-6 py-3 rounded-xl text-sm transition-all shadow-lg active:scale-95 whitespace-nowrap">
            Book This Trek Now
          </button>
          <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold font-display px-6 py-3 rounded-xl text-sm transition-all active:scale-95 whitespace-nowrap">
            Download GPX & VR Route
          </button>
        </div>
      </div>
    </div>
  );
}
