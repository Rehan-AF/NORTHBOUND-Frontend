'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Info, MapPin, Camera, AlertCircle, CheckCircle2, ChevronRight, BookOpen } from 'lucide-react';

import { useBooking } from './providers/BookingProvider';

interface FestivalsTourProps {
  onBook?: () => void;
}

export default function FestivalsTour({ onBook }: FestivalsTourProps = {}) {
  const { openBookingModal } = useBooking();
  const handleBook = onBook || (() => openBookingModal());
  const [activeDay, setActiveDay] = useState<number>(1);

  const highlights = [
    "Crossing the famous Lowari Tunnel into the isolated valleys.",
    "Exploring Chitral Fort and the majestic Tirich Mir (7,708m) viewpoint.",
    "Immersive homestays experiencing authentic Kalashi hospitality.",
    "Participating in traditional rhythmic dancing, singing, and tribal rituals."
  ];

  const itinerary = [
    {
      day: 1,
      title: "Journey to the North",
      desc: "Depart Islamabad early morning and travel towards Upper Dir and Chitral via the magnificent Lowari Tunnel. Watch the landscape dramatically shift from green plains to rugged mountain corridors."
    },
    {
      day: 2,
      title: "The Gateway to the Hindu Kush",
      desc: "Explore Chitral town, including the historic Chitral Fort and the Shahi Mosque. Later, embark on a thrilling jeep ride cutting through narrow gorges to arrive at the lush Bumburet Valley."
    },
    {
      day: 3,
      title: "The Heart of the Festival",
      desc: "Spend a full day immersed in the festival (in Bumburet or Rumbur). Experience the rhythmic circle dances, vibrant beaded cultural attire, sacred rituals, and taste local delicacies like walnut bread."
    },
    {
      day: 4,
      title: "Cultural Deep Dive",
      desc: "Visit the Kalasha Dur Museum to understand the rich anthropology of the animist tribe. Respectfully visit ancient graveyards (Karakal) and interact with the local elders, gaining profound insight into their cosmology."
    },
    {
      day: 5,
      title: "Farewell to the Valleys",
      desc: "Say a warm goodbye to your Kalashi hosts. Drive back through the winding mountain roads, spending the night in the beautiful Swat Valley or continuing halfway to Islamabad."
    },
    {
      day: 6,
      title: "End of Tour",
      desc: "Complete the final leg of the journey, arriving in Islamabad by late afternoon. Transfer to the airport or your hotel, carrying lifelong memories of the Hindu Kush."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20" id="kalash-festival-tour-root">
      {/* HERO SECTION */}
      <div className="relative h-[80vh] md:h-[70vh] w-full overflow-hidden flex items-center justify-center bg-brand-green">
        <img 
          src="https://media.gettyimages.com/id/595022390/photo/khyber-pakhtunkhwa-pakistan-kalash-girls-are-seen-with-traditional-clothes-at-bumburet-largest.jpg?s=612x612&w=0&k=20&c=AdJKSkWeOryZ2TdrI6eIE-qQNMzRDfNsZDOt53aSKOc=" 
          alt="Kalash Valley Culture" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green via-transparent to-black/30"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-brand-apricot font-mono tracking-[0.2em] font-bold uppercase text-xs sm:text-sm mb-4 border border-brand-apricot/50 rounded-full px-4 py-1.5 bg-black/20 backdrop-blur-sm"
          >
            The Last Animists of the Hindu Kush
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-black text-white tracking-tight leading-tight mb-6"
          >
            Rhythms of the Ancients: <br />
            <span className="text-brand-apricot">Kalash Valley Festival Tour</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto"
          >
            Hidden deep within the sheer valleys of Chitral lies the Kalash tribe. Step into a living museum of vibrant beads, rhythmic drumbeats, and ancient seasonal rituals preserved for over two millennia.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        
        {/* FESTIVAL SEASONS INFO CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-brand-green flex flex-col items-center text-center transform transition-transform hover:-translate-y-2">
            <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="font-display font-bold text-xl text-brand-green mb-2">Chilam Joshi (May)</h3>
            <p className="text-sm text-slate-600">The exuberant Spring festival. Welcoming the blooming season, blessing the flocks of goats, and seeking protection from the pastoral gods.</p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-brand-apricot flex flex-col items-center text-center transform transition-transform hover:-translate-y-2">
            <div className="w-12 h-12 bg-brand-apricot/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">🌾</span>
            </div>
            <h3 className="font-display font-bold text-xl text-brand-green mb-2">Uchal (August)</h3>
            <p className="text-sm text-slate-600">The lively Summer harvest celebration. Honoring the gods for a bountiful yield of cheese, corn, and wheat with massive communal feasts.</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-slate-800 flex flex-col items-center text-center transform transition-transform hover:-translate-y-2">
            <div className="w-12 h-12 bg-slate-800/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl">❄️</span>
            </div>
            <h3 className="font-display font-bold text-xl text-brand-green mb-2">Choimus (December)</h3>
            <p className="text-sm text-slate-600">The grand Winter solstice festival. A deeply spiritual time of purification, bonfire dances, and animal sacrifices to invoke divine fertility.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: ITINERARY & GUIDELINES */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* ITINERARY */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <BookOpen className="w-8 h-8 text-brand-apricot" />
                <h2 className="text-3xl font-display font-black text-brand-green">The 6-Day Itinerary</h2>
              </div>
              
              <div className="space-y-4">
                {itinerary.map((item, idx) => (
                  <div 
                    key={item.day}
                    onClick={() => setActiveDay(item.day)}
                    className={`cursor-pointer rounded-2xl transition-all duration-300 border ${
                      activeDay === item.day 
                        ? 'bg-white shadow-lg border-brand-apricot p-6' 
                        : 'bg-white/60 hover:bg-white border-transparent p-6'
                    }`}
                  >
                    <div className="flex gap-4 items-start">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-lg transition-colors ${
                        activeDay === item.day ? 'bg-brand-apricot text-white' : 'bg-slate-200 text-slate-500'
                      }`}>
                        D{item.day}
                      </div>
                      <div>
                        <h3 className={`text-xl font-bold font-display mb-2 ${activeDay === item.day ? 'text-brand-green' : 'text-slate-700'}`}>
                          {item.title}
                        </h3>
                        {activeDay === item.day && (
                          <motion.p 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="text-slate-600 leading-relaxed"
                          >
                            {item.desc}
                          </motion.p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* TRAVEL WITH RESPECT */}
            <section className="bg-brand-green rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-apricot rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <AlertCircle className="w-8 h-8 text-brand-apricot" />
                  <h2 className="text-2xl md:text-3xl font-display font-black">Travel With Respect</h2>
                </div>
                <p className="text-slate-300 mb-8 max-w-2xl text-lg font-light leading-relaxed">
                  The Kalash people warmly welcome visitors, but their culture is delicate. As anthropologists and responsible travelers, we strictly adhere to the following cultural guidelines:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <Camera className="w-6 h-6 text-brand-apricot flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-white mb-1">Photography Ethics</h4>
                      <p className="text-sm text-slate-300">Always ask for explicit permission before taking close-up portraits. Never disrupt rituals for a photograph.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Info className="w-6 h-6 text-brand-apricot flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-white mb-1">Modest Dress</h4>
                      <p className="text-sm text-slate-300">While Kalashi women wear vibrant, un-veiled attire, visitors should dress modestly outside festival grounds to respect the broader regional norms.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-brand-apricot flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-white mb-1">Sacred Altars (Malosh)</h4>
                      <p className="text-sm text-slate-300">Certain shrines and altars are restricted. Follow your guide’s instructions and never trespass into marked sacred spaces.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: STICKY SIDEBAR */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
              <h3 className="font-display font-black text-2xl text-brand-green mb-6">Tour Highlights</h3>
              
              <ul className="space-y-5 mb-8">
                {highlights.map((hlt, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-relaxed">{hlt}</span>
                  </li>
                ))}
              </ul>
              
              <div className="border-t border-slate-100 pt-8 space-y-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-display font-black text-brand-apricot">$850</span>
                  <span className="text-slate-500 text-sm font-mono uppercase tracking-wider">Per Person</span>
                </div>
                
                <button 
                  onClick={handleBook}
                  className="w-full bg-brand-apricot hover:bg-brand-apricot-dark text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-brand-apricot/30 group"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Check Dates & Book Now</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-xs text-center text-slate-400 mt-4">Includes permits, transport, and homestays.</p>
              </div>
            </div>
          </div>
          
        </div>

        {/* OTHER FESTIVALS */}
        <div className="mt-24 pt-16 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-black text-brand-green mb-4">Other Iconic Festivals</h2>
            <p className="text-slate-600 leading-relaxed">
              Discover more of Northern Pakistan's vibrant seasonal celebrations, from the blooming of cherry blossoms to ancient Persian new year rituals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Hunza Navroz */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80" 
                  alt="Hunza Navroz Festival" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-green">
                  March 21st
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-brand-green mb-2 line-clamp-2">Hunza Navroz Festival</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-3">
                  Welcome the Persian New Year in Gilgit-Baltistan. Experience community meals, hand-painted egg fights, Diram Pitti, and the incredible warmth of alpine hospitality.
                </p>
              </div>
            </div>

            {/* Cherry Blossom */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?auto=format&fit=crop&w=800&q=80" 
                  alt="Cherry Blossom Festival" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-green">
                  March - April
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-brand-green mb-2 line-clamp-2">Hunza Cherry Blossom</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-3">
                  Millions of apricot and cherry blossoms bloom in delicate pinks and whites, contrasting against the dark granite walls. Discover the ancient rituals celebrating agrarian renewal.
                </p>
              </div>
            </div>

            {/* Silk Road Echoes */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80" 
                  alt="Silk Road Festivals" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-green">
                  Summer
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-brand-green mb-2 line-clamp-2">Silk Road Echoes & Ginani</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-3">
                  Learn about Ginani (harvest) and Bopfau (oxen sowing) festivals, and the rare Hunzakoot instruments like the dadang and dammal.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
