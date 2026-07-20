'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Camera, 
  MapPin, 
  Clock, 
  Sun, 
  SunDim,
  ShieldCheck,
  HeartPulse,
  Backpack,
  BatteryCharging,
  Video,
  Send,
  UserCheck,
  Mail,
  Clapperboard,
  Film
} from 'lucide-react';

type TabType = 'gallery' | 'essentials' | 'collab';

export default function TravellerVlogHub() {
  const [activeTab, setActiveTab] = useState<TabType>('gallery');
  const [pitchForm, setPitchForm] = useState({ name: '', link: '', idea: '' });
  const [mediaForm, setMediaForm] = useState({ name: '', location: '', link: '' });
  const [showPitchSuccess, setShowPitchSuccess] = useState(false);
  const [showMediaSuccess, setShowMediaSuccess] = useState(false);
  const [showInquirySuccess, setShowInquirySuccess] = useState(false);

  const handlePitchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPitchSuccess(true);
    setPitchForm({ name: '', link: '', idea: '' });
    setTimeout(() => setShowPitchSuccess(false), 3000);
  };

  const handleMediaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowMediaSuccess(true);
    setMediaForm({ name: '', location: '', link: '' });
    setTimeout(() => setShowMediaSuccess(false), 3000);
  };
  
  const handleCrewRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setShowInquirySuccess(true);
    setTimeout(() => setShowInquirySuccess(false), 3000);
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans pb-24">
      {/* Hero Section */}
 <div className="relative pt-32 pb-20 overflow-hidden bg-brand-green">
        <div className="absolute inset-0 bg-[url('https://media.istockphoto.com/id/489640092/photo/mt-k2-reflection.jpg?b=1&s=612x612&w=0&k=20&c=Mf-DswyHJB3JJtz-WyaNdlH9P_shrSaC-K6sd7_T3q8=')] bg-cover bg-center opacity-40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md mb-6"
          >
            <Camera className="w-4 h-4 text-brand-apricot" />
            <span className="text-xs font-mono tracking-widest font-bold uppercase text-white">The Traveller & Vlogger Community</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white leading-tight mb-6"
          >
            Share Your Journey:<br />The Ultimate Karakoram Content Hub
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            A dedicated space for vloggers, creators, and daily travelers to connect, pitch collaborations, and access premium production support in Gilgit-Baltistan.
          </motion.p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-2 flex flex-col md:flex-row gap-2">
          {[
            { id: 'gallery', label: 'Community Gallery & Hotspots', icon: Camera },
            { id: 'essentials', label: 'Behind The Scenes & Essentials', icon: ShieldCheck },
            { id: 'collab', label: 'Creator Pitch & Network', icon: UserCheck }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-display font-bold text-sm transition-all ${
                activeTab === tab.id 
                  ? 'bg-brand-green text-white shadow-md' 
                  : 'bg-transparent text-slate-600 hover:bg-slate-50 hover:text-brand-green'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 min-h-[500px]">
        {/* TAB 1: Gallery & Hotspots */}
        {activeTab === 'gallery' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-brand-apricot/20 flex items-center justify-center text-brand-apricot">
                    <SunDim className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-display font-black text-brand-green">Golden Hour Photo Spots</h2>
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Discover the prime coordinates in Hunza and Skardu. We've mapped out the exact best times to shoot, lighting conditions, and specific scenic angles for the perfect shot.
                </p>
                
                <div className="space-y-4">
                  {[
                    { title: "Passu Cones at Sunrise", desc: "Golden light hits the jagged peaks. Best shot from the KKH straightaway.", time: "05:30 AM - 06:15 AM", icon: Sun },
                    { title: "Duikar Viewpoint Sunset", desc: "Panoramic view of Rakaposhi and Ladyfinger peak bathed in warm twilight.", time: "06:00 PM - 07:00 PM", icon: SunDim },
                    { title: "Attabad Lake Reflections", desc: "Calm turquoise waters provide perfect mirror reflections before the mid-day breeze.", time: "07:00 AM - 09:00 AM", icon: Camera }
                  ].map((spot, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4 hover:border-brand-green/30 transition-all">
                      <div className="mt-1 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-brand-green shrink-0">
                        <spot.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-1">{spot.title}</h4>
                        <p className="text-sm text-slate-600 mb-2">{spot.desc}</p>
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-brand-apricot bg-brand-apricot/10 px-2 py-1 rounded-md">
                          <Clock className="w-3 h-3" />
                          {spot.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Media Form */}
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-brand-green/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-apricot/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <h3 className="text-xl font-display font-black text-brand-green mb-2">Submit Your Media</h3>
                <p className="text-sm text-slate-500 mb-6">Upload a link to your pictures or vlogs to be featured in our community gallery.</p>
                
                {showMediaSuccess ? (
                  <div className="bg-green-50 text-green-700 border border-green-200 p-4 rounded-xl flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-green-500" />
                    <span className="font-medium text-sm">Media submitted successfully! Our team will review it.</span>
                  </div>
                ) : (
                  <form onSubmit={handleMediaSubmit} className="space-y-5 relative z-10">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Your Name / Handle</label>
                      <input 
                        required
                        type="text"
                        value={mediaForm.name}
                        onChange={(e) => setMediaForm({...mediaForm, name: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-apricot focus:border-transparent transition-all"
                        placeholder="@travel_vlogger"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Location Shot</label>
                      <input 
                        required
                        type="text"
                        value={mediaForm.location}
                        onChange={(e) => setMediaForm({...mediaForm, location: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-apricot focus:border-transparent transition-all"
                        placeholder="e.g., Khunjerab Pass"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Content Link (YouTube/Insta)</label>
                      <input 
                        required
                        type="url"
                        value={mediaForm.link}
                        onChange={(e) => setMediaForm({...mediaForm, link: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-apricot focus:border-transparent transition-all"
                        placeholder="https://..."
                      />
                    </div>
                    <button type="submit" className="w-full bg-brand-green text-white font-bold font-display rounded-xl py-4 flex items-center justify-center gap-2 hover:bg-brand-green-dark transition-all hover:shadow-lg active:scale-95">
                      <Send className="w-4 h-4" />
                      Submit to Gallery
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Gallery Grid */}
            <div className="mt-16">
               <h3 className="text-2xl font-display font-black text-brand-green mb-8 text-center">Featured Community Drops</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    "https://images.unsplash.com/photo-1596464148416-e0916276a9f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bm9ydGhlcm4lMjBhcmVhcyUyMG9mJTIwcGFraXN0YW58ZW58MHx8MHx8fDA%3D",
                    "https://plus.unsplash.com/premium_photo-1661878309257-f4343940ce4d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bm9ydGhlcm4lMjBhcmVhcyUyMG9mJTIwcGFraXN0YW58ZW58MHx8MHx8fDA%3D",
                    "https://media.istockphoto.com/id/2183921802/photo/aerial-drone-view-of-attabad-lake-in-a-beautiful-autumn-season-at-passu-karakoram-mountains.webp?a=1&b=1&s=612x612&w=0&k=20&c=bIjNc0YMTJUhKI2E8HpYpYv7ShiTw1jIeV12rsLlw00=",
                    "https://plus.unsplash.com/premium_photo-1724604871348-298594ad4eed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fG5vcnRoZXJuJTIwYXJlYXMlMjBvZiUyMHBha2lzdGFufGVufDB8fDB8fHww"
                  ].map((img, i) => (
                    <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-200">
                      <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <div className="text-white text-xs font-bold flex items-center gap-1.5"><Video className="w-3 h-3" /> Play Vlog</div>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: Behind The Scenes & Essentials */}
        {activeTab === 'essentials' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-display font-black text-brand-green mb-4">Preparation & Protocols</h2>
              <p className="text-slate-600">Ensure a smooth and safe production in the remote mountain valleys of Gilgit-Baltistan.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-green/5 rounded-bl-full transition-transform group-hover:scale-110"></div>
                <div className="w-12 h-12 rounded-2xl bg-brand-green/10 text-brand-green flex items-center justify-center mb-6">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Stay Safe in GB</h3>
                <p className="text-sm text-slate-600 mb-6 line-clamp-3">Protocols for high-altitude health and remote mountain traversing. Acclimatization is key before strenuous hikes.</p>
                <ul className="space-y-2 text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-apricot"></div> Hydrate constantly</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-apricot"></div> Ascend gradually</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-apricot"></div> Carry basic medical kits</li>
                </ul>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-apricot/10 rounded-bl-full transition-transform group-hover:scale-110"></div>
                <div className="w-12 h-12 rounded-2xl bg-brand-apricot/20 text-brand-apricot flex items-center justify-center mb-6">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Local Guide Directory</h3>
                <p className="text-sm text-slate-600 mb-6 line-clamp-3">Spotlighting the value of certified indigenous porters and safety liaisons who understand the terrain intimately.</p>
                <ul className="space-y-2 text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green"></div> Fluent in local dialects</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green"></div> Access to hidden trails</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green"></div> Rescue certified</li>
                </ul>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-100 rounded-bl-full transition-transform group-hover:scale-110"></div>
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center mb-6">
                  <Backpack className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">What to Pack</h3>
                <p className="text-sm text-slate-600 mb-6">Dynamic gear checklist optimized for content creators moving electronic equipment in freezing weather.</p>
                <ul className="space-y-2 text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> Keep batteries warm (pockets)</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> ND filters for bright snow</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div> Heavy-duty power banks</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-brand-green rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 text-white mt-12">
               <div>
                  <h3 className="text-2xl font-display font-bold mb-2 flex items-center gap-2"><BatteryCharging className="w-6 h-6 text-brand-apricot" /> Equipment Survival Tip</h3>
                  <p className="text-slate-300 max-w-2xl">Cold drains batteries up to 50% faster. Always keep spare drone and camera batteries close to your body heat inside an inner jacket pocket before flight or filming.</p>
               </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: Creator Pitch & Network */}
        {activeTab === 'collab' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Pitch Form */}
              <div className="lg:col-span-5 bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-brand-green/5">
                <div className="w-12 h-12 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mb-6">
                  <Clapperboard className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-black text-brand-green mb-3">Pitch Your Collaboration</h3>
                <p className="text-slate-600 mb-8 text-sm leading-relaxed">
                  Creative vloggers can submit content proposals to unlock special booking discounts and custom travel planning options.
                </p>

                {showPitchSuccess ? (
                  <div className="bg-green-50 text-green-700 border border-green-200 p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6 text-green-600" />
                    </div>
                    <span className="font-bold text-lg">Pitch Submitted!</span>
                    <p className="text-sm">We've received your proposal. Our partnerships team will review it and reach out shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handlePitchSubmit} className="space-y-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Channel Name / Brand</label>
                      <input 
                        required
                        type="text"
                        value={pitchForm.name}
                        onChange={(e) => setPitchForm({...pitchForm, name: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                        placeholder="e.g., Mountain Nomads"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Primary Social Link</label>
                      <input 
                        required
                        type="url"
                        value={pitchForm.link}
                        onChange={(e) => setPitchForm({...pitchForm, link: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all"
                        placeholder="https://youtube.com/..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">The Big Idea</label>
                      <textarea 
                        required
                        value={pitchForm.idea}
                        onChange={(e) => setPitchForm({...pitchForm, idea: e.target.value})}
                        rows={4}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all resize-none"
                        placeholder="Briefly describe what you want to shoot in GB and how we can help..."
                      />
                    </div>
                    <button type="submit" className="w-full bg-brand-apricot text-white font-bold font-display rounded-xl py-4 flex items-center justify-center gap-2 hover:bg-brand-apricot-dark transition-all hover:shadow-lg active:scale-95">
                      Submit Proposal
                    </button>
                  </form>
                )}
              </div>

              {/* Network Directory */}
              <div className="lg:col-span-7">
                <h3 className="text-2xl font-display font-black text-slate-900 mb-6">Vlogger Directory</h3>
                <p className="text-slate-600 mb-8">Connect with other creators who have recently explored Gilgit-Baltistan. Collaborate and share resources.</p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { name: "Alex In Mountains", region: "Khunjerab Pass", style: "Moto-Vlogging" },
                    { name: "Sara Explores", region: "Skardu Valley", style: "Cinematic Drone" },
                    { name: "Nomadic Diaries", region: "Fairy Meadows", style: "Documentary" },
                    { name: "Peak Productions", region: "Hunza", style: "Timelapse & Astro" },
                  ].map((creator, i) => (
                    <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full hover:border-brand-green/30 transition-all">
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-slate-900">{creator.name}</h4>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-brand-green bg-brand-green/10 px-2 py-1 rounded-md">{creator.style}</span>
                        </div>
                        <p className="text-sm text-slate-500 mb-6 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Recent: {creator.region}</p>
                      </div>
                      <button 
                        onClick={() => alert(`Contacting ${creator.name}... (Demo)`)}
                        className="w-full py-2.5 rounded-lg border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        Contact via Email
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </div>

      {/* Production On Demand Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="relative rounded-[2.5rem] overflow-hidden bg-brand-green p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1634629471714-db17fbf70c0c?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          
          <div className="relative z-10 lg:w-2/3 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-brand-apricot text-xs font-bold uppercase tracking-widest mb-6">
              <Film className="w-3.5 h-3.5" /> Premium Agency Services
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white leading-tight mb-6">
              Production On Demand
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl leading-relaxed">
              We offer dedicated <strong className="text-white">Cameramen & Professional Drone Pilots</strong> for your expeditions. We handle local drone flight permits (NOCs) and provide field assistants trained to carry production equipment across challenging mountain trails.
            </p>
            
            <ul className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center lg:justify-start text-sm text-white font-medium mb-8 lg:mb-0">
              <li className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-brand-apricot" /> NOC Permit Handlers</li>
              <li className="flex items-center gap-2"><UserCheck className="w-5 h-5 text-brand-apricot" /> Certified Drone Pilots</li>
              <li className="flex items-center gap-2"><Backpack className="w-5 h-5 text-brand-apricot" /> Gear Sherpas</li>
            </ul>
          </div>
          
          <div className="relative z-10 lg:w-1/3 w-full">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 md:p-8">
              {showInquirySuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h4 className="text-white font-bold text-xl mb-2">Request Received</h4>
                  <p className="text-slate-300 text-sm">Our production logistics manager will contact you in 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleCrewRequest} className="space-y-4">
                  <h4 className="text-white font-display font-bold text-xl mb-4">Inquire Production Crew</h4>
                  <input required type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-apricot focus:bg-white/10 transition-all" />
                  <input required type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-brand-apricot focus:bg-white/10 transition-all" />
                  <button type="submit" className="w-full bg-brand-apricot text-white font-bold rounded-xl py-3.5 hover:bg-brand-apricot-dark transition-all hover:scale-[1.02] active:scale-[0.98]">
                    Request Production Crew
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
