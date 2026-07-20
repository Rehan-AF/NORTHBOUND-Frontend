'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Users, Heart, MapPin, ChevronRight, ShieldCheck, Utensils, Mountain } from 'lucide-react';

import { useBooking } from './providers/BookingProvider';

interface WomenOnlyToursProps {
  onBook?: (id: string, title: string) => void;
}

export default function WomenOnlyTours({ onBook }: WomenOnlyToursProps = {}) {
  const { openBookingModal } = useBooking();
  const handleBook = onBook || openBookingModal;
  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-apricot" />,
      title: "Safe & Empowering",
      desc: "Travel with peace of mind in a secure, women-only group environment, fostering deep connections and mutual empowerment."
    },
    {
      icon: <Users className="w-8 h-8 text-brand-apricot" />,
      title: "Local Women Guides",
      desc: "All our trips are guided by inspiring local female guides, offering authentic insights and supporting local female employment."
    },
    {
      icon: <Utensils className="w-8 h-8 text-brand-apricot" />,
      title: "Culinary Immersion",
      desc: "Learn the secrets of traditional Balti and Hunza cuisine directly from the matriarchs of the mountain communities."
    },
    {
      icon: <Heart className="w-8 h-8 text-brand-apricot" />,
      title: "Cultural Exchange",
      desc: "Engage in meaningful dialogue and cultural exchange with local women artisans, farmers, and entrepreneurs."
    }
  ];

  const tours = [
    {
      id: "women-hunza-culture",
      title: "Hunza Cultural Immersion",
      subtitle: "Heritage & Artisans",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
      vibe: "Inspiring, educational, and deeply cultural.",
      desc: "A bespoke women-only cultural trip through the Hunza Valley. Visit women-led carpet weaving centers, explore the ancient Altit and Baltit forts, and share tea with local families, all while guided by a knowledgeable local female guide.",
      icon: <MapPin className="w-5 h-5" />
    },
    {
      id: "women-alpine-trek",
      title: "Alpine Sisterhood Trek",
      subtitle: "Gentle Hikes & Nature",
      image: "https://images.unsplash.com/photo-1522771730849-014529ed7f3e?auto=format&fit=crop&q=80&w=800",
      vibe: "Active, refreshing, and supportive.",
      desc: "Join a supportive group of women for light to moderate trekking around the beautiful Borith Lake and Passu Glacier. Guided by experienced local female mountaineers, this trek combines breathtaking scenery with a strong sense of camaraderie.",
      icon: <Mountain className="w-5 h-5" />
    },
    {
      id: "women-culinary-tour",
      title: "Flavors of Gilgit-Baltistan",
      subtitle: "Local Foods of Hunza & Skardu",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
      vibe: "Delicious, hands-on, and heartwarming.",
      desc: "A unique culinary journey focusing on the local foods of Hunza and Skardu. Join local women in their kitchens to learn how to prepare Chapshuro, Diram Pitti, and traditional Mamtu (dumplings). Taste the renowned organic apricots, walnuts, and wild thyme tea.",
      icon: <Utensils className="w-5 h-5" />
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20 relative overflow-hidden" id="women-only-tours-root">
      
      {/* HERO SECTION */}
      <div className="relative h-[80vh] md:h-[75vh] w-full flex items-center justify-center bg-brand-green z-10">
        <img 
          src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=2000" 
          alt="Women enjoying the mountains" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green via-transparent to-black/40"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <ShieldCheck className="w-5 h-5 text-brand-apricot" />
            <span className="text-brand-apricot font-mono tracking-[0.2em] font-bold uppercase text-xs sm:text-sm border border-brand-apricot/50 rounded-full px-4 py-1.5 bg-black/40 backdrop-blur-sm">
              Empowered Journeys
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-black text-white tracking-tight leading-tight mb-6"
          >
            Sisterhood in the Mountains: <br />
            <span className="text-brand-apricot">Bespoke Women-Only Trips</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-3xl mx-auto"
          >
            Experience the majestic Karakoram Range in a safe, supportive, and empowering environment. Guided entirely by local women, these exclusive trips offer deep cultural immersion, from trekking alpine trails to learning the culinary secrets of Hunza and Skardu.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 relative z-20">
        
        {/* THE EXPERIENCE */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-black text-brand-green mb-4">Why Travel With Us?</h2>
            <div className="w-24 h-1 bg-brand-apricot mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="bg-white border-t-4 border-brand-green p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform"
              >
                <div className="w-14 h-14 bg-brand-green/10 rounded-full flex items-center justify-center mb-6">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold font-display text-brand-green mb-3">{feat.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* THE TOURS */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-black text-brand-green mb-4">Our Exclusive Women-Only Tours</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Discover a curated selection of cultural, culinary, and trekking experiences designed for female travelers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tours.map((tour, idx) => (
              <motion.div 
                key={tour.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col group"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={tour.image} 
                    alt={tour.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-brand-apricot text-xs font-bold tracking-wider uppercase mb-1 block">{tour.subtitle}</span>
                    <h3 className="font-display font-black text-2xl text-white">{tour.title}</h3>
                  </div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col">
                  <div className="bg-slate-50 rounded-xl p-4 mb-6 border border-slate-100">
                    <span className="text-xs text-slate-500 uppercase tracking-wider block mb-1">The Vibe</span>
                    <p className="text-brand-green font-bold text-sm">{tour.vibe}</p>
                  </div>
                  
                  <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow">
                    {tour.desc}
                  </p>

                  <button 
                    onClick={() => handleBook(tour.id, tour.title)}
                    className="w-full bg-brand-apricot hover:bg-brand-apricot-dark text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-brand-apricot/30"
                  >
                    {tour.icon}
                    <span>Reserve Your Journey</span>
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
