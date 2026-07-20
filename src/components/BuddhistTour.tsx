'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Info, MapPin, CheckCircle2, ChevronRight, BookOpen, Compass, Mountain } from 'lucide-react';

import { useBooking } from './providers/BookingProvider';

interface BuddhistTourProps {
  onBook?: () => void;
}

export default function BuddhistTour({ onBook }: BuddhistTourProps = {}) {
  const { openBookingModal } = useBooking();
  const handleBook = onBook || (() => openBookingModal());
  const [activeDay, setActiveDay] = useState<number>(1);

  const highlights = [
    {
      title: "Face-to-Face with the Sacred Guardian",
      desc: "Stand before the impressive 7th-century Kargah Buddha carving, a majestic standing figure etched into the cliffside overlooking a lush river valley.",
      icon: <Compass className="w-6 h-6 text-brand-apricot" />
    },
    {
      title: "Ancient Stupas & Petroglyphs",
      desc: "Expert guided tours through historic sites, discovering hidden rock carvings, ancient monasteries, and the Manthal Buddha Rock.",
      icon: <BookOpen className="w-6 h-6 text-brand-apricot" />
    },
    {
      title: "Immersive Cultural Experience",
      desc: "Engage with local mountain communities, understanding how centuries of Silk Road history have shaped their lives and traditions.",
      icon: <Info className="w-6 h-6 text-brand-apricot" />
    },
    {
      title: "Majestic Karakoram Scenery",
      desc: "Travel through some of the world's most stunning landscapes, where snow-capped peaks and deep valleys provide a profound spiritual backdrop.",
      icon: <Mountain className="w-6 h-6 text-brand-apricot" />
    }
  ];

  const itinerary = [
    {
      day: 1,
      title: "The Gateway to History",
      location: "Islamabad to Gilgit",
      desc: "Begin your spiritual journey by traveling from Islamabad to Gilgit. Upon arrival, visit the Gilgit Museum to explore ancient artifacts and the historic Chinese cemetery, setting the stage for the profound history you will uncover."
    },
    {
      day: 2,
      title: "The Sacred Guardian",
      location: "Kargah Buddha, Gilgit",
      desc: "A detailed exploration of the Kargah Buddha, located 10km from Gilgit. Stand in awe of this impressive 7th-century standing Buddha carving on the cliff. We will also visit the remnants of ancient monasteries and Stupas in the nearby vicinity, reflecting on the monks and pilgrims who once gathered here."
    },
    {
      day: 3,
      title: "The Monastic Legacy",
      location: "Gilgit to Skardu",
      desc: "Travel through dramatic mountain passes to Skardu. Visit the ancient Manthal Buddha Rock, a large granite boulder covered in intricate engravings of Buddha dating back to the 8th century, and explore other historical rock inscriptions."
    },
    {
      day: 4,
      title: "Deep in the Karakoram",
      location: "Skardu Surroundings",
      desc: "Discover further Buddhist rock carvings hidden deep in the Karakoram. We will explore ancient ruins and petroglyphs along the old Silk Road path, deciphering the stories left by ancient travelers and monks."
    },
    {
      day: 5,
      title: "Spiritual Ascent & Departure",
      location: "Skardu to Islamabad",
      desc: "Spend a peaceful morning reflecting by the serene waters of the alpine lakes before your departure. A scenic flight or drive brings you back to Islamabad, concluding a transformative journey through time."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20" id="buddhist-tour-root">
      {/* HERO SECTION */}
      <div className="relative h-[80vh] md:h-[70vh] w-full overflow-hidden flex items-center justify-center bg-brand-green">
        <img 
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxpDKa9zkX0RebUC6KbGAa-G0_NoFRCYkTyhJDeIBhjg&s=10" 
          alt="Majestic Kargah Buddha rock carving on a cliff overlooking a lush river valley with monks and pilgrims" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green via-transparent to-black/40"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-brand-apricot font-mono tracking-[0.2em] font-bold uppercase text-xs sm:text-sm mb-4 border border-brand-apricot/50 rounded-full px-4 py-1.5 bg-black/20 backdrop-blur-sm"
          >
            The Sacred Buddhist Pilgrimage
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-black text-white tracking-tight leading-tight mb-6"
          >
            Footsteps of the Monks: <br />
            <span className="text-brand-apricot text-3xl md:text-5xl">Gilgit-Baltistan</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-3xl mx-auto"
          >
            Embark on a profound journey through time to explore Gilgit's historic role as a major center of Buddhism along the ancient Silk Road. Discover centuries-old rock carvings, sacred stupas, and the monastic legacy etched into the Karakoram mountains.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        
        {/* HIGHLIGHTS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {highlights.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-brand-green flex flex-col items-center text-center transform transition-transform hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-brand-green/10 rounded-full flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-brand-green mb-3">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: ITINERARY */}
          <div className="lg:col-span-8 space-y-12">
            <section>
              <div className="flex items-center gap-3 mb-8">
                <BookOpen className="w-8 h-8 text-brand-apricot" />
                <h2 className="text-3xl font-display font-black text-brand-green">Detailed 5-Day Itinerary</h2>
              </div>
              
              <div className="relative border-l-2 border-slate-200 ml-6 space-y-8">
                {itinerary.map((item, idx) => (
                  <div key={item.day} className="relative pl-8">
                    {/* Timeline dot */}
                    <div 
                      onClick={() => setActiveDay(item.day)}
                      className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center cursor-pointer transition-colors ${
                        activeDay === item.day ? 'bg-brand-apricot' : 'bg-slate-300'
                      }`}
                    >
                      <span className="text-white text-xs font-bold">{item.day}</span>
                    </div>

                    <div 
                      onClick={() => setActiveDay(item.day)}
                      className={`cursor-pointer rounded-2xl transition-all duration-300 border ${
                        activeDay === item.day 
                          ? 'bg-white shadow-lg border-brand-apricot p-6' 
                          : 'bg-white/60 hover:bg-white border-transparent p-6'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className={`text-xl font-bold font-display ${activeDay === item.day ? 'text-brand-green' : 'text-slate-700'}`}>
                          {item.title}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 bg-slate-100 px-3 py-1 rounded-full flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {item.location}
                        </span>
                      </div>
                      
                      {activeDay === item.day ? (
                        <motion.p 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="text-slate-600 leading-relaxed mt-4"
                        >
                          {item.desc}
                        </motion.p>
                      ) : (
                        <p className="text-slate-500 line-clamp-2 mt-2">{item.desc}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: STICKY SIDEBAR */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
              <h3 className="font-display font-black text-2xl text-brand-green mb-6">Join the Pilgrimage</h3>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <Calendar className="w-6 h-6 text-brand-apricot flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Duration</h4>
                    <p className="text-sm text-slate-500">5 Days, 4 Nights</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-brand-apricot flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Locations</h4>
                    <p className="text-sm text-slate-500">Gilgit, Skardu, Karakoram Highway</p>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-slate-100 pt-8 space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-display font-black text-brand-apricot">$750</span>
                  <span className="text-slate-500 text-sm font-mono uppercase tracking-wider">Per Person</span>
                </div>
                
                <button 
                  onClick={handleBook}
                  className="w-full bg-brand-apricot hover:bg-brand-apricot-dark text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-brand-apricot/30 group"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Book Your Spiritual Journey</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-xs text-center text-slate-400 mt-4">Includes expert guidance, transport, and heritage accommodations.</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
