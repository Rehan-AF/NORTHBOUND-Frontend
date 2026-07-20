'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mountain, Compass, Camera, Tent, Loader2, Mail, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

const itineraries = {
  trekking: {
    title: "The Ultimate Baltoro & K2 Base Camp Expedition",
    description: "A rugged, high-altitude journey into the heart of the Karakoram. Witness the convergence of the world's greatest glaciers and stand in the shadow of K2.",
    highlights: ["Skardu Valley Acclimatization", "Trek via Askole & Jhola", "Concordia (Throne Room of the Mountain Gods)", "K2 Base Camp Excursion"]
  },
  culture: {
    title: "Hunza Valley & Silk Route Heritage",
    description: "Immerse yourself in the ancient traditions of Gilgit-Baltistan. Explore centuries-old forts, walk the historic Silk Route, and experience the legendary hospitality of the Hunza people.",
    highlights: ["Baltit & Altit Forts", "Khunjerab Pass (China Border)", "Hussaini Suspension Bridge", "Traditional Gilgiti Cultural Dinner"]
  },
  photography: {
    title: "Karakoram Lens: Fairy Meadows to Attabad",
    description: "Designed for visual storytellers. Capture the golden hour hitting the killer mountain (Nanga Parbat) and the surreal turquoise waters of Attabad Lake.",
    highlights: ["Fairy Meadows & Nanga Parbat View", "Attabad Lake Boat Safari", "Passu Cones Sunset Session", "Eagle's Nest Sunrise Panoramic"]
  },
  camping: {
    title: "Rakaposhi Base Camp & Alpine Meadows",
    description: "Escape the crowds and sleep under a billion stars. This itinerary focuses on pristine camping spots, crackling bonfires, and the majestic Rakaposhi peak.",
    highlights: ["Minapin Village Hike", "Hapakun Meadows Camp", "Rakaposhi Base Camp Trek", "Stargazing & Bonfire Nights"]
  }
};

export default function CustomTripBuilder() {
  const [duration, setDuration] = useState('7-10 Days');
  const [groupSize, setGroupSize] = useState('Couple');
  const [interest, setInterest] = useState('culture');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setShowResult(false);
    setSubmitted(false);
    
    // Simulate API/Loading delay for premium feel
    setTimeout(() => {
      setIsGenerating(false);
      setShowResult(true);
    }, 1200);
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  const selectedItinerary = itineraries[interest as keyof typeof itineraries];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20 relative overflow-hidden">
      {/* HERO SECTION */}
      <div className="relative pt-24 pb-16 w-full flex items-center justify-center bg-brand-green z-10 text-center px-6">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000')] opacity-20 mix-blend-overlay object-cover"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-black/30"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto mt-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <Sparkles className="w-5 h-5 text-brand-apricot" />
            <span className="text-brand-apricot font-mono tracking-[0.2em] font-bold uppercase text-xs sm:text-sm">
              Tailor-Made Experiences
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black text-white tracking-tight leading-tight mb-4"
          >
            Build Your Dream <br /> Gilgit-Baltistan Adventure
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-green-light font-medium leading-relaxed"
          >
            Tell us your preferences and our engine will instantly craft the perfect itinerary outline just for you.
          </motion.p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* THE FORM (Left Side) */}
          <div className="w-full lg:w-5/12">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
              <h2 className="text-2xl font-display font-black text-slate-900 mb-6 border-b border-slate-100 pb-4">
                Trip Preferences
              </h2>
              
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide font-mono">
                    Duration
                  </label>
                  <div className="relative">
                    <select 
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-900 py-3 px-4 pr-8 rounded-xl leading-tight focus:outline-none focus:bg-white focus:border-brand-green transition-colors font-medium"
                    >
                      <option value="3-5 Days">3-5 Days</option>
                      <option value="7-10 Days">7-10 Days</option>
                      <option value="14+ Days">14+ Days</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide font-mono">
                    Group Size
                  </label>
                  <div className="relative">
                    <select 
                      value={groupSize}
                      onChange={(e) => setGroupSize(e.target.value)}
                      className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-900 py-3 px-4 pr-8 rounded-xl leading-tight focus:outline-none focus:bg-white focus:border-brand-green transition-colors font-medium"
                    >
                      <option value="Solo">Solo</option>
                      <option value="Couple">Couple</option>
                      <option value="Family/Small Group">Family / Small Group</option>
                      <option value="Large Group">Large Group (8+)</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3 uppercase tracking-wide font-mono">
                    Primary Interest
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${interest === 'trekking' ? 'bg-brand-green/5 border-brand-green' : 'bg-slate-50 border-slate-200 hover:border-brand-green/40'}`}>
                      <input type="radio" name="interest" value="trekking" checked={interest === 'trekking'} onChange={() => setInterest('trekking')} className="hidden" />
                      <Mountain className={`w-5 h-5 ${interest === 'trekking' ? 'text-brand-green' : 'text-slate-400'}`} />
                      <span className={`text-sm font-bold ${interest === 'trekking' ? 'text-brand-green' : 'text-slate-600'}`}>Hardcore Trekking</span>
                    </label>
                    <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${interest === 'culture' ? 'bg-brand-green/5 border-brand-green' : 'bg-slate-50 border-slate-200 hover:border-brand-green/40'}`}>
                      <input type="radio" name="interest" value="culture" checked={interest === 'culture'} onChange={() => setInterest('culture')} className="hidden" />
                      <Compass className={`w-5 h-5 ${interest === 'culture' ? 'text-brand-green' : 'text-slate-400'}`} />
                      <span className={`text-sm font-bold ${interest === 'culture' ? 'text-brand-green' : 'text-slate-600'}`}>Culture & Heritage</span>
                    </label>
                    <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${interest === 'photography' ? 'bg-brand-green/5 border-brand-green' : 'bg-slate-50 border-slate-200 hover:border-brand-green/40'}`}>
                      <input type="radio" name="interest" value="photography" checked={interest === 'photography'} onChange={() => setInterest('photography')} className="hidden" />
                      <Camera className={`w-5 h-5 ${interest === 'photography' ? 'text-brand-green' : 'text-slate-400'}`} />
                      <span className={`text-sm font-bold ${interest === 'photography' ? 'text-brand-green' : 'text-slate-600'}`}>Photography</span>
                    </label>
                    <label className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${interest === 'camping' ? 'bg-brand-green/5 border-brand-green' : 'bg-slate-50 border-slate-200 hover:border-brand-green/40'}`}>
                      <input type="radio" name="interest" value="camping" checked={interest === 'camping'} onChange={() => setInterest('camping')} className="hidden" />
                      <Tent className={`w-5 h-5 ${interest === 'camping' ? 'text-brand-green' : 'text-slate-400'}`} />
                      <span className={`text-sm font-bold ${interest === 'camping' ? 'text-brand-green' : 'text-slate-600'}`}>Camping</span>
                    </label>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isGenerating}
                  className="w-full bg-brand-green hover:bg-brand-green/90 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      Generate My Itinerary
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* THE RESULT PANEL (Right Side) */}
          <div className="w-full lg:w-7/12">
            <AnimatePresence mode="wait">
              {!showResult && !isGenerating && (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50 p-8 text-center"
                >
                  <Compass className="w-16 h-16 text-slate-300 mb-4" />
                  <h3 className="text-xl font-display font-bold text-slate-400 mb-2">Ready to explore?</h3>
                  <p className="text-slate-500 max-w-sm mx-auto">Select your preferences on the left and click generate to see your custom itinerary.</p>
                </motion.div>
              )}

              {isGenerating && (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center rounded-3xl bg-white shadow-xl border border-slate-100 p-8 text-center"
                >
                  <Loader2 className="w-16 h-16 text-brand-green animate-spin mb-6" />
                  <h3 className="text-2xl font-display font-black text-slate-900 mb-2 animate-pulse">Crafting Your Adventure...</h3>
                  <p className="text-slate-500">Consulting local guides and checking route conditions.</p>
                </motion.div>
              )}

              {showResult && (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col h-full"
                >
                  {/* Result Header */}
                  <div className="bg-brand-green p-8 text-white relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                      <Mountain className="w-32 h-32" />
                    </div>
                    <span className="inline-block bg-brand-apricot text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 shadow-sm">
                      Your Custom Plan
                    </span>
                    <p className="text-brand-green-light font-medium mb-1">
                      Here is your {duration} {interest} itinerary for a {groupSize}.
                    </p>
                    <h3 className="text-3xl font-display font-black mb-2 relative z-10 text-white">
                      {selectedItinerary.title}
                    </h3>
                  </div>

                  {/* Result Body */}
                  <div className="p-8 flex-grow">
                    <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                      {selectedItinerary.description}
                    </p>
                    
                    <h4 className="font-display font-black text-slate-900 mb-4 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-brand-apricot" />
                      Key Highlights
                    </h4>
                    <ul className="space-y-3 mb-8">
                      {selectedItinerary.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                          <span className="text-slate-700 font-medium">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Lead Gen Footer */}
                  <div className="bg-slate-50 p-8 border-t border-slate-100 mt-auto">
                    {!submitted ? (
                      <div>
                        <h4 className="font-display font-black text-slate-900 mb-2">Love this itinerary?</h4>
                        <p className="text-sm text-slate-600 mb-4">Enter your email and we'll send you the detailed day-by-day plan along with a free, no-obligation quote.</p>
                        <form onSubmit={handleQuoteSubmit} className="flex flex-col sm:flex-row gap-3">
                          <div className="relative flex-grow">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <Mail className="h-5 w-5 text-slate-400" />
                            </div>
                            <input
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="your@email.com"
                              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green transition-all"
                            />
                          </div>
                          <button 
                            type="submit"
                            className="bg-brand-apricot hover:bg-amber-500 text-slate-900 font-bold py-3 px-6 rounded-xl transition-all shadow-md whitespace-nowrap"
                          >
                            Send Me This Quote
                          </button>
                        </form>
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-green-50 border border-green-200 rounded-xl p-6 text-center"
                      >
                        <CheckCircle2 className="w-10 h-10 text-green-500 mx-auto mb-3" />
                        <h4 className="font-display font-black text-green-900 mb-1">Quote Requested!</h4>
                        <p className="text-green-700 text-sm">We've received your request and will send the detailed {duration} itinerary to your email shortly.</p>
                      </motion.div>
                    )}
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
        </div>
      </div>
    </div>
  );
}
