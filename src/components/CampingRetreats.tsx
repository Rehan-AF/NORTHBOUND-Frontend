'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Telescope, Music, Flame, Tent, MapPin, ChevronRight, Moon } from 'lucide-react';

import { useBooking } from './providers/BookingProvider';

interface CampingRetreatsProps {
  onBook?: (id: string, title: string) => void;
}

export default function CampingRetreats({ onBook }: CampingRetreatsProps = {}) {
  const { openBookingModal } = useBooking();
  const handleBook = onBook || openBookingModal;
  const experiences = [
    {
      icon: <Telescope className="w-8 h-8 text-brand-apricot" />,
      title: "Deep-Sky Stargazing",
      desc: "We provide high-powered telescopes to view the craters of the moon, Saturn's rings, and distant galaxies in zero-light-pollution skies."
    },
    {
      icon: <Music className="w-8 h-8 text-brand-apricot" />,
      title: "Live Rabab Music",
      desc: "Lose yourself in the soulful, traditional strings of the local Rabab, played live around the campfire by local musicians."
    },
    {
      icon: <Flame className="w-8 h-8 text-brand-apricot" />,
      title: "Bonfire & Live BBQ",
      desc: "Unlimited firewood, freshly grilled live BBQ (Chicken Tikka/Kebabs), and traditional mountain Tumuru (wild thyme) tea."
    },
    {
      icon: <Tent className="w-8 h-8 text-brand-apricot" />,
      title: "Premium Alpine Gear",
      desc: "All-weather expedition tents, thick sleeping pads, and sub-zero sleeping bags to keep you completely warm and comfortable."
    }
  ];

  const destinations = [
    {
      id: "camping-hapakun",
      title: "Hapakun Meadows",
      subtitle: "The Lush Forest Retreat",
      image: "https://images.unsplash.com/photo-1537905569824-f89f14cceb68?auto=format&fit=crop&q=80&w=800",
      vibe: "Cozy, green, and perfect for beginners, couples, or families.",
      desc: "Highlighting a beautiful, moderate trek through dense alpine forests to reach the lush green pastures of Hapakun. Enjoy a relaxed evening vibe, grazing yaks, and a warm bonfire surrounded by pristine nature."
    },
    {
      id: "camping-rakaposhi",
      title: "Rakaposhi Base Camp",
      subtitle: "The Ultimate Alpine Experience",
      image: "https://images.unsplash.com/photo-1522771730849-014529ed7f3e?auto=format&fit=crop&q=80&w=800",
      vibe: "Thrilling, rugged, and majestic.",
      desc: "Camp at 3,500m right beside the sweeping Minapin Glacier. Witness the jaw-dropping, vertical 7,788m ice wall of Rakaposhi illuminated by moonlight. Experience expedition-style camping and the absolute thrill of a bonfire in the high mountains."
    },
    {
      id: "camping-kho",
      title: "Kho Camping Site",
      subtitle: "The Serene Valley Escape",
      image: "https://images.unsplash.com/photo-1504280390267-33106d152c11?auto=format&fit=crop&q=80&w=800",
      vibe: "Peaceful, exclusive, and deeply relaxing.",
      desc: "A hidden gem site serving as the perfect off-the-beaten-path retreat. Revel in the tranquility, the sound of the nearby flowing river, and the ultimate privacy it offers for a perfect, uninterrupted evening around the campfire."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20 relative overflow-hidden" id="camping-retreats-root">
      {/* Subtle Starry Background Effect */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at center, #cbd5e1 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      {/* HERO SECTION */}
      <div className="relative h-[80vh] md:h-[75vh] w-full flex items-center justify-center bg-brand-green z-10">
        <img 
          src="https://images.unsplash.com/photo-1496080174650-637e3f22fa03?auto=format&fit=crop&q=80&w=2000" 
          alt="Wild camping under the stars" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green via-transparent to-black/40"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Moon className="w-5 h-5 text-brand-apricot" />
            <span className="text-brand-apricot font-mono tracking-[0.2em] font-bold uppercase text-xs sm:text-sm border border-brand-apricot/50 rounded-full px-4 py-1.5 bg-black/40 backdrop-blur-sm">
              Melodies Under The Milky Way
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-black text-white tracking-tight leading-tight mb-6"
          >
            Nights to Remember: <br />
            <span className="text-brand-apricot">Wild Camping, Rabab, & Stargazing</span> <br />
            <span className="text-3xl md:text-5xl text-white">in the Karakoram</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-3xl mx-auto"
          >
            Trade city lights for distant galaxies. Feel the crisp mountain air as you gather around a crackling bonfire, enveloped by the soulful, echoing strings of live traditional Rabab music. Explore the cosmos through a high-powered telescope under the shadow of giant peaks, and let the majestic wilderness awaken your spirit.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 relative z-20">
        
        {/* THE NIGHT-TIME EXPERIENCE */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-black text-brand-green mb-4">The Night-Time Experience</h2>
            <div className="w-24 h-1 bg-brand-apricot mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="bg-white border-t-4 border-brand-green p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform"
              >
                <div className="w-14 h-14 bg-brand-green/10 rounded-full flex items-center justify-center mb-6">
                  {exp.icon}
                </div>
                <h3 className="text-xl font-bold font-display text-brand-green mb-3">{exp.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* THE CAMPING DESTINATIONS */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-black text-brand-green mb-4">Exclusive Camping Destinations</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Choose your perfect wilderness escape, from lush alpine meadows to rugged glacier-side base camps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {destinations.map((dest, idx) => (
              <motion.div 
                key={dest.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={dest.image} 
                    alt={dest.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-brand-apricot text-xs font-bold tracking-wider uppercase mb-1 block">{dest.subtitle}</span>
                    <h3 className="font-display font-black text-2xl text-white">{dest.title}</h3>
                  </div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col">
                  <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
                    <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">The Vibe</span>
                    <p className="text-brand-green font-bold text-sm">{dest.vibe}</p>
                  </div>
                  
                  <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow">
                    {dest.desc}
                  </p>

                  <button 
                    onClick={() => handleBook(dest.id, dest.title)}
                    className="w-full bg-brand-apricot hover:bg-brand-apricot-dark text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-brand-apricot/30"
                  >
                    <Tent className="w-5 h-5" />
                    <span>Reserve Your Tent</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
