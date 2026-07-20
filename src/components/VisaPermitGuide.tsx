'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Map, FileCheck, Mountain, AlertCircle, CheckCircle2, XCircle, ChevronDown, FileText, ArrowRight } from 'lucide-react';

import { useBooking } from './providers/BookingProvider';

interface VisaPermitGuideProps {
  onBook?: () => void;
}

export default function VisaPermitGuide({ onBook }: VisaPermitGuideProps = {}) {
  const { openBookingModal } = useBooking();
  const handleBook = onBook || (() => openBookingModal());
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does a Pakistan Tourist e-Visa take?",
      answer: "The official processing time via the NADRA online portal is typically 7-10 working days. We recommend applying at least 3-4 weeks before your intended travel date to account for any unexpected administrative delays."
    },
    {
      question: "Do I need a permit for Fairy Meadows or Hunza?",
      answer: "No. Hunza Valley, Fairy Meadows, Skardu town, and the Karakoram Highway are considered \"Open Zones.\" You only need a valid standard Tourist e-Visa to visit these areas."
    },
    {
      question: "Can I trek to K2 Base Camp without a guide?",
      answer: "No. The Baltoro Glacier and K2 Base Camp (Concordia) are situated in a restricted military zone. Independent trekking is strictly prohibited. You must be accompanied by a licensed guide from a registered tour operator and hold a valid NOC."
    },
    {
      question: "What documents do I need to carry at Gilgit-Baltistan police checkpoints?",
      answer: "You must carry your original passport, multiple printed copies of your valid e-Visa, and our agency's official Letter of Invitation (LOI) / booking confirmation. Our guides usually handle the checkpoint registrations for you."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans pb-20 relative overflow-hidden" id="visa-guide-root">
      
      {/* HERO SECTION */}
      <div className="relative h-[60vh] md:h-[50vh] w-full flex items-center justify-center bg-blue-900 z-10">
        <div className="absolute inset-0 bg-blue-950 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/50 via-transparent to-blue-950/80"></div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 mb-6"
          >
            <Shield className="w-5 h-5 text-amber-400" />
            <span className="text-amber-400 font-mono tracking-[0.2em] font-bold uppercase text-xs sm:text-sm border border-amber-400/50 rounded-full px-4 py-1.5 bg-black/20 backdrop-blur-sm">
              Official Guide 2026
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight mb-4"
          >
            Pakistan Visas, NOCs & <br />
            <span className="text-blue-300">Trekking Permits Explained</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-blue-100 font-medium leading-relaxed max-w-2xl mx-auto"
          >
            From the standard e-Visa to restricted Karakoram trekking permits, we handle the red tape so you can focus on the adventure. Navigate Pakistan with confidence.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* THE "OPEN ZONE" vs. "RESTRICTED ZONE" BREAKDOWN */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20"
        >
          <div className="text-center mb-10 mt-10">
            <h2 className="text-3xl md:text-4xl font-display font-black text-blue-950 mb-4">Travel Zones Demystified</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Understanding where you can travel freely and where governmental clearance is required in Gilgit-Baltistan.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Open Zone Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border-t-4 border-t-green-500 border border-slate-100">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <Map className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-2xl font-display font-black text-slate-900 mb-2">The "Open Zones"</h3>
              <div className="inline-block bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6">
                No NOC Required
              </div>
              <p className="text-slate-600 mb-6">
                Standard tourists holding a valid e-Visa can freely travel to these areas without any additional military or interior ministry permits.
              </p>
              <ul className="space-y-4">
                {['Hunza Valley & Khunjerab Pass', 'Skardu Town & Shigar Valley', 'Deosai National Park', 'Fairy Meadows & Nanga Parbat Base Camp', 'The Karakoram Highway (KKH)'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Restricted Zone Card */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border-t-4 border-t-red-500 border border-slate-100">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-display font-black text-slate-900 mb-2">The "Restricted Zones"</h3>
              <div className="inline-block bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6">
                NOC & Guide Mandatory
              </div>
              <p className="text-slate-600 mb-6">
                These sensitive border and glacier regions require a Non-Objection Certificate (NOC) and mandatory accompaniment by a licensed guide.
              </p>
              <ul className="space-y-4">
                {['The Baltoro Glacier (K2 Base Camp / Concordia)', 'Snow Lake & Hispar La Trek', 'Areas near the Line of Control (LoC) in Ghanche', 'Specific border valleys in Ghizer & Ishkoman', 'All peaks above 6,500m'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* THE NOC & PTDC PROCESS */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 bg-blue-950 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <FileCheck className="w-64 h-64" />
          </div>
          
          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-black mb-4">Securing Your NOC</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">The step-by-step process of obtaining clearance for restricted trekking zones.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {/* Step 1 */}
            <div className="bg-blue-900/50 backdrop-blur-md rounded-2xl p-6 border border-blue-800/50 relative">
              <div className="absolute -top-5 -left-5 w-10 h-10 bg-amber-400 text-blue-950 font-black rounded-xl flex items-center justify-center text-xl shadow-lg">1</div>
              <h4 className="text-xl font-display font-bold mb-3 text-white mt-2">No Independent Applications</h4>
              <p className="text-blue-100/80 text-sm leading-relaxed">
                Foreigners <span className="font-bold text-amber-300">cannot</span> apply for an NOC independently. The Ministry of Tourism does not process individual tourist requests for restricted zones.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-blue-900/50 backdrop-blur-md rounded-2xl p-6 border border-blue-800/50 relative">
              <div className="absolute -top-5 -left-5 w-10 h-10 bg-amber-400 text-blue-950 font-black rounded-xl flex items-center justify-center text-xl shadow-lg">2</div>
              <h4 className="text-xl font-display font-bold mb-3 text-white mt-2">Book with a Licensed Operator</h4>
              <p className="text-blue-100/80 text-sm leading-relaxed">
                You must book your expedition through a registered, PTDC-licensed operator (like us). We act as your official guarantor during your stay in the restricted zone.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-blue-900/50 backdrop-blur-md rounded-2xl p-6 border border-blue-800/50 relative">
              <div className="absolute -top-5 -left-5 w-10 h-10 bg-amber-400 text-blue-950 font-black rounded-xl flex items-center justify-center text-xl shadow-lg">3</div>
              <h4 className="text-xl font-display font-bold mb-3 text-white mt-2">We Handle the Paperwork</h4>
              <p className="text-blue-100/80 text-sm leading-relaxed">
                Send us your passport copy, visa, and passport-sized photos. We submit these to the Ministry of Interior. Processing takes <span className="font-bold text-white">7-14 working days</span>, so advance booking is mandatory.
              </p>
            </div>
          </div>
        </motion.div>

        {/* EXPEDITION & MOUNTAINEERING PERMITS */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20"
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="w-full md:w-1/2">
                <div className="inline-block bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 border border-slate-200">
                  Technical Alpinism
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-black text-blue-950 mb-6">Expedition & Mountaineering Permits</h2>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  For professional climbers tackling the highest peaks in the Karakoram, additional specialized permits and logistics are required by the Gilgit-Baltistan Council.
                </p>
                
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0 border border-blue-100">
                      <Mountain className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Climbing Permits & Royalties</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">Required for all peaks above 6,500m. Royalty fees vary dramatically based on the mountain's altitude and the season (e.g., K2 vs. Broad Peak).</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center shrink-0 border border-green-100">
                      <Map className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">CKNP Environmental Fees</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">The Central Karakoram National Park charges environmental fees for waste management and ecological preservation in the glacier zones.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center shrink-0 border border-amber-100">
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">Askari Aviation Rescue Bond</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">A mandatory $10,000 USD helicopter rescue bond must be deposited with Askari Aviation for high-altitude expeditions. We facilitate the setup of this bond for our clients.</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="w-full md:w-1/2 relative">
                <div className="absolute inset-0 bg-blue-900/10 rounded-2xl -rotate-3 transform z-0"></div>
                <img 
                  src="https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&q=80&w=1000" 
                  alt="Mountaineer on a glacier" 
                  className="rounded-2xl shadow-xl relative z-10 w-full h-auto object-cover aspect-square md:aspect-auto md:h-[500px]"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-black text-blue-950 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-600">Quick answers to common visa and permit queries.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openFaq === index ? 'border-blue-300 shadow-md ring-1 ring-blue-100' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className={`font-bold font-display text-lg ${openFaq === index ? 'text-blue-900' : 'text-slate-800'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 shrink-0 ${
                    openFaq === index ? 'text-blue-600 rotate-180' : 'text-slate-400'
                  }`} />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CALL TO ACTION */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-3xl p-10 md:p-16 text-center text-slate-900 shadow-xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <FileText className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl md:text-5xl font-display font-black mb-6">Need an NOC?</h2>
            <p className="text-xl font-medium mb-10 opacity-90">
              Book Your Trek With Our PTDC-Licensed Team Today and let us handle the bureaucratic heavy lifting.
            </p>
            <button
              onClick={handleBook}
              className="bg-blue-950 hover:bg-blue-900 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto"
            >
              Start Your Application <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
