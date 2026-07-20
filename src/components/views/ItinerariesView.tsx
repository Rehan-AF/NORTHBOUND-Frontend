'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { Compass } from 'lucide-react';
import TourCard from '@/components/TourCard';
import { TOURS_DATA } from '@/data/toursData';
import { useLanguage } from '@/components/providers/LanguageProvider';

function ItinerariesContent() {
  const { language } = useLanguage();
  const searchParams = useSearchParams();

  const initialRegion = searchParams.get('region') || '';
  const initialKeyword = searchParams.get('q') || '';
  const initialDifficulty = searchParams.get('difficulty') || '';

  const [searchKeyword, setSearchKeyword] = useState(initialKeyword);
  const [searchRegion, setSearchRegion] = useState(initialRegion);
  const [searchDifficulty, setSearchDifficulty] = useState(initialDifficulty);

  useEffect(() => {
    if (initialRegion) setSearchRegion(initialRegion);
    if (initialKeyword) setSearchKeyword(initialKeyword);
    if (initialDifficulty) setSearchDifficulty(initialDifficulty);
  }, [initialRegion, initialKeyword, initialDifficulty]);

  const handleResetSearch = () => {
    setSearchKeyword('');
    setSearchRegion('');
    setSearchDifficulty('');
  };

  const filteredTours = TOURS_DATA.filter((tour) => {
    const matchesRegion = !searchRegion || tour.region.toLowerCase().includes(searchRegion.toLowerCase());
    const matchesDifficulty = !searchDifficulty || tour.difficulty.toLowerCase().includes(searchDifficulty.toLowerCase());
    const matchesKeyword = !searchKeyword || 
      tour.title.toLowerCase().includes(searchKeyword.toLowerCase()) || 
      tour.shortDescription.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      tour.highlights.some(h => h.toLowerCase().includes(searchKeyword.toLowerCase()));
    return matchesRegion && matchesDifficulty && matchesKeyword;
  });

  return (
    <motion.div
      key="itineraries-viewport"
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="py-16 bg-slate-50 min-h-screen"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10" id="tours-catalog-root">
        {/* Header info */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block">
            Complete Expedition Catalogue
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-brand-green">
            Choose Your Path Into the Karakorams
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
            Use our quick dynamic search dials to sift through multi-week extreme mountaineering treks, standard alpine family pastures, and cultural photographer road trips.
          </p>
        </div>

        {/* Filter and Search Bar Dials inside itineraries page */}
        <div className="p-5 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-4 max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Keyword selection */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                Filter Keywords
              </label>
              <input
                type="text"
                placeholder="Search title, details..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
              />
            </div>

            {/* Region Select */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                Adventure Region
              </label>
              <select
                value={searchRegion}
                onChange={(e) => setSearchRegion(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800 font-medium cursor-pointer"
              >
                <option value="">All Areas</option>
                <option value="Skardu">Skardu (Karakorams)</option>
                <option value="Hunza">Hunza (Khunjerab)</option>
                <option value="Gilgit">Gilgit (Nanga Parbat)</option>
              </select>
            </div>

            {/* Difficulty Select */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                Difficulty Rating
              </label>
              <select
                value={searchDifficulty}
                onChange={(e) => setSearchDifficulty(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800 font-medium cursor-pointer"
              >
                <option value="">All Difficulty Grades</option>
                <option value="Easy">Easy / Cultural tour</option>
                <option value="Moderate">Moderate Alpine trek</option>
                <option value="Extreme">Extreme expedition</option>
              </select>
            </div>
          </div>

          {/* Filter actions status */}
          <div className="flex items-center justify-between text-xs border-t border-slate-100 pt-3.5">
            <span className="text-slate-400 font-mono">
              Query results: <strong>{filteredTours.length}</strong> tours matches
            </span>

            {(searchKeyword || searchRegion || searchDifficulty) && (
              <button
                onClick={handleResetSearch}
                id="reset-search-filters"
                className="text-brand-apricot hover:text-brand-apricot-dark font-semibold hover:underline"
              >
                Reset search filters &times;
              </button>
            )}
          </div>
        </div>

        {/* Tours Catalog Grid output */}
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <div key={tour.id}>
                <TourCard tour={tour} />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 max-w-xl mx-auto">
            <Compass className="mx-auto h-12 w-12 text-slate-300 animate-spin-slow mb-4" />
            <h3 className="font-display font-bold text-xl text-brand-green mb-2">No Matching Routes Found</h3>
            <p className="text-slate-500 text-xs sm:text-sm mb-6">
              We haven&apos;t launched expeditions meeting those exact details yet. Let&apos;s look through our standard general calendar catalog!
            </p>
            <button
              onClick={handleResetSearch}
              className="px-5 py-2.5 rounded-xl bg-brand-green text-white font-display text-xs font-bold shadow-md hover:bg-brand-green-dark transition-all cursor-pointer"
            >
              Browse full active calendar
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ItinerariesView() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center bg-slate-50 min-h-screen">
          <div className="h-10 w-10 border-4 border-brand-apricot border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-mono text-sm">Loading Expedition Catalogue...</p>
        </div>
      }
    >
      <ItinerariesContent />
    </Suspense>
  );
}
