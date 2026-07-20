'use client';

import { Tour } from '../types';
import { Calendar, Compass, Star, Heart, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { TRANSLATIONS, TOURS_DATA_TRANSLATIONS } from '../data/translations';

import { useBooking } from './providers/BookingProvider';
import { useFavorites } from './providers/FavoritesProvider';
import { useLanguage } from './providers/LanguageProvider';

interface TourCardProps {
  tour: Tour;
  onSelect?: (tour: Tour) => void;
  onBook?: (tourId: string, tourTitle: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (tour: Tour) => void;
  language?: 'en' | 'zh';
}

export default function TourCard({
  tour,
  onSelect,
  onBook,
  isFavorite: propIsFavorite,
  onToggleFavorite,
  language: propLanguage
}: TourCardProps) {
  const { openTourDetail, openBookingModal } = useBooking();
  const { isFavorite: checkFavorite, toggleFavorite } = useFavorites();
  const { language: contextLanguage } = useLanguage();

  const language = propLanguage || contextLanguage;
  const isFavorite = propIsFavorite !== undefined ? propIsFavorite : checkFavorite(tour.id);
  const handleSelect = onSelect || openTourDetail;
  const handleBook = onBook || openBookingModal;
  const handleToggleFavorite = onToggleFavorite || toggleFavorite;

  const t = TRANSLATIONS[language];
  const localTour = TOURS_DATA_TRANSLATIONS[language].find(item => item.id === tour.id) || tour;

  // Determine difficulty styling
  const getDifficultyStyles = (level: string) => {
    switch (level) {
      case 'Easy':
        return 'bg-emerald-50 text-emerald-700 border-emerald-150';
      case 'Moderate':
        return 'bg-brand-apricot-light text-brand-apricot border-brand-apricot/20';
      case 'Strenuous':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Extreme':
        return 'bg-red-50 text-red-800 border-red-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getDifficultyLabel = (level: string) => {
    if (language === 'zh') {
      switch (level) {
        case 'Easy': return '轻便 / 优质观光';
        case 'Moderate': return '中等高山挑战';
        case 'Extreme': return '极限高海拔通过';
        default: return level;
      }
    }
    return `${level} Grade`;
  };

  return (
    <motion.div
      className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 h-full relative"
      whileHover={{ y: -6 }}
      id={`tour-card-${tour.id}`}
    >
      {/* Tour Image with Zoom and Badges */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
        <img
          src={tour.image}
          alt={localTour.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 animate-fade-in"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        
        {/* Region tag */}
        <span className="absolute top-4 left-4 inline-flex items-center space-x-1 rounded-full bg-brand-green/85 text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
          <Compass className="h-3.5 w-3.5 text-brand-apricot animate-spin-slow" />
          <span>{tour.region === 'Gilgit' && language === 'zh' ? '吉尔吉特' : tour.region === 'Hunza' && language === 'zh' ? '罕萨' : tour.region === 'Skardu' && language === 'zh' ? '斯卡杜' : tour.region}</span>
        </span>

        {/* Wishlist Heart toggle Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleToggleFavorite(tour);
          }}
          id={`favorite-toggle-${tour.id}`}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-slate-400 hover:text-red-500 hover:bg-white active:scale-90 transition-all shadow-md z-10"
          aria-label="Add to favorites"
        >
          <Heart className={`h-5 w-5 transition-transform ${isFavorite ? 'fill-red-500 text-red-500 scale-110' : 'scale-100'}`} />
        </button>

        {/* Difficulty overlay badge */}
        <span className={`absolute bottom-4 left-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${getDifficultyStyles(tour.difficulty)}`}>
          {getDifficultyLabel(tour.difficulty)}
        </span>
      </div>

      {/* Tour Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Meta Info */}
        <div className="flex items-center text-xs text-slate-500 font-mono mb-2 justify-between">
          <span className="flex items-center">
            <Calendar className="mr-1 h-3.5 w-3.5 text-brand-apricot animate-bounce" />
            {tour.duration.replace('Days', language === 'zh' ? '天' : 'Days')}
          </span>
          <span className="flex items-center text-amber-500">
            <Star className="mr-1 h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            4.9 {language === 'zh' ? '(42条好评)' : '(42 reviews)'}
          </span>
        </div>

        {/* Title */}
        <h3 
          onClick={() => handleSelect(tour)}
          className="font-display font-black text-lg text-brand-green group-hover:text-brand-apricot transition-colors hover:cursor-pointer line-clamp-1 mb-2 tracking-tight"
        >
          {localTour.title}
        </h3>

        {/* Short Text */}
        <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed mb-6 font-sans">
          {localTour.shortDescription}
        </p>

        {/* Pricing structure & Booking button */}
        <div className="border-t border-slate-100 pt-4 flex items-center justify-between mt-auto">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
              {language === 'zh' ? '参考团费 / 境外人均' : 'Price / Person'}
            </span>
            <div className="flex items-baseline space-x-1.5">
              <span className="font-display font-extrabold text-xl text-brand-green">{tour.price}</span>
              {tour.originalPrice && (
                <span className="text-xs text-slate-400 line-through font-mono font-bold">{tour.originalPrice}</span>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            {/* Outline Info Trigger */}
            <button
              onClick={() => handleSelect(tour)}
              id={`view-details-${tour.id}`}
              className="px-3 py-2 rounded-xl border border-slate-200 text-slate-700 hover:text-white hover:bg-brand-green hover:border-brand-green text-xs font-bold transition-all flex items-center cursor-pointer select-none active:scale-95"
            >
              <span>{t.common.viewDetails}</span>
            </button>

            {/* Direct Book Trigger */}
            <button
              onClick={() => handleBook(tour.id, localTour.title)}
              id={`direct-book-${tour.id}`}
              className="custom-button-action px-3 py-2 rounded-xl bg-brand-apricot text-white font-bold text-xs shadow-md hover:bg-brand-apricot-dark transition-all cursor-pointer select-none active:scale-95 flex items-center gap-1"
            >
              <span>{language === 'zh' ? '预订' : 'Book'}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
