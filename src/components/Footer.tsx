'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Compass, Mail, Phone, MapPin, Heart, ArrowUp, Milestone, X, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  onNavigate?: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [activeInfo, setActiveInfo] = useState<{ title: string; message: string } | null>(null);
  
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-green-dark border-t border-white/5 text-slate-300 font-sans" id="footer-root">
      
      {/* Upper footer links and brand columns */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Intro Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 w-fit cursor-pointer">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-apricot text-white font-semibold">
                <Compass className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-black tracking-tight text-white">
                NORTHBOUND <span className="text-brand-apricot">TOURS</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Northbound Tours is Northern Pakistan’s premier, award-winning destination management agency. We safely spearhead expeditions, cultural tracks, and family honeymoons across Gilgit-Baltistan’s iconic valleys.
            </p>
            <div className="text-xs font-mono font-bold text-slate-500">
              License No: GB-DFS-79021-T
            </div>
          </div>

          {/* Quick Pathways List */}
          <div className="space-y-3">
            <h4 className="font-display font-extrabold text-white text-sm uppercase tracking-wider">
              Explore Journeys
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link 
                  href="/destinations?region=Skardu" 
                  className="hover:text-brand-apricot transition-colors outline-none cursor-pointer block"
                >
                  Skardu & K2 Base Camp
                </Link>
              </li>
              <li>
                <Link 
                  href="/destinations?region=Hunza" 
                  className="hover:text-brand-apricot transition-colors outline-none cursor-pointer block"
                >
                  Hunza Valley & Passu
                </Link>
              </li>
              <li>
                <Link 
                  href="/destinations?region=Gilgit" 
                  className="hover:text-brand-apricot transition-colors outline-none cursor-pointer block"
                >
                  Gilgit & Fairy Meadows
                </Link>
              </li>
              <li>
                <Link 
                  href="/blog" 
                  className="hover:text-brand-apricot transition-colors outline-none cursor-pointer block"
                >
                  Mountain Packlists Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="/vehicles" 
                  className="hover:text-brand-apricot transition-colors text-left outline-none cursor-pointer block"
                >
                  Our Rugged Vehicle Fleet
                </Link>
              </li>
            </ul>
          </div>

          {/* Practical Checklist details */}
          <div className="space-y-3">
            <h4 className="font-display font-extrabold text-white text-sm uppercase tracking-wider">
              Resources & Info
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a 
                  href="#rules" 
                  onClick={(e) => { 
                    e.preventDefault(); 
                    setActiveInfo({ 
                      title: 'Permit Requirements Info', 
                      message: 'Karakoram trekking permits generally require a 4-6 weeks processing window for international passport holders. Our desks handle registration fully.' 
                    }); 
                  }} 
                  className="hover:text-brand-apricot transition-colors font-sans block"
                >
                  Permit Requirements Info
                </a>
              </li>
              <li>
                <a 
                  href="#insurance" 
                  onClick={(e) => { 
                    e.preventDefault(); 
                    setActiveInfo({ 
                      title: 'Rescue Insurance Guide', 
                      message: 'High-altitude rescue insurance covering helicopter evacuations up to 6,000m is required for extreme grade treks.' 
                    }); 
                  }} 
                  className="hover:text-brand-apricot transition-colors font-sans block"
                >
                  Rescue Insurance Guide
                </a>
              </li>
              <li>
                <a 
                  href="#eco" 
                  onClick={(e) => { 
                    e.preventDefault(); 
                    setActiveInfo({ 
                      title: 'Eco-Trekking Protocols', 
                      message: 'We strictly abide by sustainable leave-no-trace protocols across Baltoro and Nanga Parbat trails. Portable waste bins are provided.' 
                    }); 
                  }} 
                  className="hover:text-brand-apricot transition-colors font-sans block"
                >
                  Eco-Trekking Protocols
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-apricot transition-colors text-left outline-none cursor-pointer block">
                  Corporate Group Safaris
                </Link>
              </li>
            </ul>
          </div>

          {/* Basecamp Contact Coordinates */}
          <div className="space-y-3 text-xs">
            <h4 className="font-display font-extrabold text-white text-sm uppercase tracking-wider">
              Emergency Contacts
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-brand-apricot shrink-0" />
                <span>+92 345 554 4099 (24h Desk)</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-brand-apricot shrink-0" />
                <span>info@northboundtours.pk</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-brand-apricot shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Jutial KKH Bypass, Gilgit, Pakistan
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Brand partners */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-6">
          <div className="flex flex-wrap gap-8 items-center">
            <span className="text-[10px] font-bold font-mono uppercase tracking-widest block text-slate-400">Affiliations:</span>
            <span className="font-semibold text-slate-400 flex items-center gap-1">
              <Milestone className="h-4 w-4 text-brand-apricot" /> Pakistan Tourism Board (PTDC)
            </span>
            <span className="font-semibold text-slate-400">Karakoram Area Dev Alliance</span>
            <span className="font-semibold text-slate-400">Adventure Tour Operators Assoc.</span>
          </div>

          <button
            onClick={scrollToTop}
            id="footer-back-to-top-btn"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-brand-apricot hover:text-white transition-all text-slate-400 active:scale-95 cursor-pointer flex items-center justify-center space-x-1"
            title="Scroll To Top"
          >
            <span className="text-[10px] font-bold uppercase font-mono tracking-wider">Top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

      </div>

      {/* Copy-tag foot bar */}
      <div className="bg-brand-green-darker py-6 text-xs text-slate-500 border-t border-white/5 font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Northbound Tours Pakistan. Developed with elegant React capabilities. All rights reserved.
          </p>
          <div className="flex items-center justify-center space-x-1 text-slate-600">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500 inline" />
            <span>for mountain lovers worldwide</span>
          </div>
        </div>
      </div>

      {/* Custom elegant info popup */}
      <AnimatePresence>
        {activeInfo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              className="fixed inset-0 bg-brand-green-dark/80 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveInfo(null)}
            />
            <motion.div 
              className="bg-white text-slate-800 rounded-3xl p-6 shadow-2xl relative border border-slate-150 max-w-md w-full z-10"
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', duration: 0.35 }}
            >
              <button 
                onClick={() => setActiveInfo(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 active:scale-90 transition-all"
              >
                <X className="h-4 w-4" />
              </button>
              
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-brand-apricot-light text-brand-apricot flex items-center justify-center">
                  <Info className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-brand-green">
                  {activeInfo.title}
                </h3>
              </div>
              
              <p className="text-sm text-slate-600 leading-relaxed font-sans mb-3">
                {activeInfo.message}
              </p>

              <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={() => setActiveInfo(null)}
                  className="px-4 py-2 bg-brand-green text-white text-xs font-semibold rounded-xl hover:bg-brand-green-dark active:scale-95 transition-all cursor-pointer"
                >
                  Acknowledge
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </footer>
  );
}
