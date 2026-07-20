'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Heart, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useFavorites } from '../providers/FavoritesProvider';
import { useBooking } from '../providers/BookingProvider';

export default function FavoritesDrawer() {
  const router = useRouter();
  const { favorites, favoritesDrawerOpen, setFavoritesDrawerOpen, toggleFavorite } = useFavorites();
  const { openBookingModal, openTourDetail } = useBooking();

  return (
    <AnimatePresence>
      {favoritesDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="favorites-drawer-viewport">
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-brand-green-dark/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFavoritesDrawerOpen(false)}
          />

          {/* Panel slider */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              className="w-screen max-w-md bg-white text-slate-800 shadow-2xl relative flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-brand-green text-white">
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-brand-apricot fill-brand-apricot" />
                  <h3 className="font-display font-black text-lg">My Saved Treks ({favorites.length})</h3>
                </div>
                <button
                  onClick={() => setFavoritesDrawerOpen(false)}
                  className="p-1.5 rounded-lg bg-black/20 hover:bg-black/30 text-white transition-all cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body Content */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {favorites.length > 0 ? (
                  favorites.map((tour) => (
                    <div 
                      key={tour.id} 
                      className="p-4 rounded-2xl border border-slate-100 hover:border-brand-green/10 bg-slate-50 flex items-center gap-4 hover:shadow-sm transition-all"
                    >
                      <img 
                        src={tour.image} 
                        alt={tour.title} 
                        className="h-16 w-16 rounded-xl object-cover shrink-0 shadow-sm bg-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 
                          onClick={() => {
                            openTourDetail(tour);
                            setFavoritesDrawerOpen(false);
                          }}
                          className="font-display font-bold text-slate-800 text-sm leading-tight hover:text-brand-apricot cursor-pointer truncate"
                        >
                          {tour.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono">{tour.duration} | {tour.region}</span>
                        <span className="font-display font-bold block text-xs text-brand-green mt-1">{tour.price} / person</span>
                      </div>
                      <button
                        onClick={() => toggleFavorite(tour)}
                        className="text-slate-300 hover:text-red-500 font-bold p-1 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        title="Remove from Saved"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-20 text-slate-400 font-sans space-y-3">
                    <Heart className="h-12 w-12 mx-auto text-slate-200 animate-pulse" />
                    <p className="text-xs">
                      Your physical saved list is empty. Explore our itinerary cards and click the heart icon to save!
                    </p>
                    <button
                      onClick={() => {
                        setFavoritesDrawerOpen(false);
                        router.push('/itineraries');
                      }}
                      className="px-4 py-2 rounded-xl bg-brand-green text-white text-xs font-semibold hover:bg-brand-green-dark transition-all"
                    >
                      Find Journeys
                    </button>
                  </div>
                )}
              </div>

              {/* Footer Action */}
              {favorites.length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-3">
                  <button
                    onClick={() => {
                      setFavoritesDrawerOpen(false);
                      openBookingModal();
                    }}
                    className="w-full text-center py-3 rounded-xl bg-brand-apricot text-white font-display font-bold text-sm shadow-md hover:bg-brand-apricot-dark transition-all flex items-center justify-center space-x-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Book From Saved Roster ({favorites.length})</span>
                  </button>
                  <p className="text-[10px] text-slate-400 text-center font-mono">
                    *Trekking rates guaranteed for 2026 seasons.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
