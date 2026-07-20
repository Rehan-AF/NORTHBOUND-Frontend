'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Compass, Menu, X, Phone, Mail, Map, Calendar, Heart, Languages, ChevronDown, ChevronRight, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRANSLATIONS } from '../data/translations';
import { useLanguage } from './providers/LanguageProvider';
import { useBooking } from './providers/BookingProvider';
import { useFavorites } from './providers/FavoritesProvider';

const TOURISM_TIMEZONES = [
  {
    id: 'pk-skardu',
    tz: 'Asia/Karachi',
    labelEn: 'Karakoram HQ',
    labelZh: '喀喇昆仑区',
    emoji: '🏔️',
    descEn: 'Skardu Base',
    descZh: '吉尔吉特-巴尔蒂斯坦'
  },
  {
    id: 'pk-hunza',
    tz: 'Asia/Karachi',
    labelEn: 'Hunza Valley',
    labelZh: '罕萨长寿谷',
    emoji: '🌸',
    descEn: 'Karimabad Peak Time',
    descZh: '春花秋枫观景最佳'
  },
  {
    id: 'pk-isb',
    tz: 'Asia/Karachi',
    labelEn: 'Islamabad HQ',
    labelZh: '伊堡总部',
    emoji: '🏛️',
    descEn: 'Capital Command',
    descZh: '全天候运营支持'
  },
  {
    id: 'ae-dxb',
    tz: 'Asia/Dubai',
    labelEn: 'Dubai Hub',
    labelZh: '迪拜空港',
    emoji: '✈️',
    descEn: 'Global Transit',
    descZh: '进出境核心中转枢纽'
  },
  {
    id: 'uk-lon',
    tz: 'Europe/London',
    labelEn: 'London Liaison',
    labelZh: '伦敦代表处',
    emoji: '🇬🇧',
    descEn: 'UK Booking Liaison',
    descZh: '欧美出港咨询点'
  },
  {
    id: 'us-nyc',
    tz: 'America/New_York',
    labelEn: 'New York Hub',
    labelZh: '纽约办事处',
    emoji: '🗽',
    descEn: 'North America Support',
    descZh: '美洲专线对接'
  },
  {
    id: 'cn-sha',
    tz: 'Asia/Shanghai',
    labelEn: 'Shanghai Base',
    labelZh: '上海联络处',
    emoji: '🇨🇳',
    descEn: 'China Client Desk',
    descZh: '亚太贵宾服务线'
  },
  {
    id: 'jp-tyo',
    tz: 'Asia/Tokyo',
    labelEn: 'Tokyo Office',
    labelZh: '东京联络处',
    emoji: '🇯🇵',
    descEn: 'Japan Liaison',
    descZh: '亚洲专区营地预约'
  }
];

const formatTimeForZone = (tz: string, lang: 'en' | 'zh') => {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  };
  return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', options).format(new Date());
};

interface NavbarProps {
  activeView?: string;
  setActiveView?: (view: string) => void;
  onOpenBookingModal?: () => void;
  selectedFavoriteCount?: number;
  onOpenFavorites?: () => void;
  language?: 'en' | 'zh';
  setLanguage?: (lang: 'en' | 'zh') => void;
}

export default function Navbar(props: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { language, toggleLanguage } = useLanguage();
  const { openBookingModal } = useBooking();
  const { favorites, setFavoritesDrawerOpen } = useFavorites();

  const activeView = pathname === '/' ? 'home' : pathname.replace('/', '');
  const selectedFavoriteCount = favorites.length;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<string | null>(null);
  const t = TRANSLATIONS[language];

  // Timezone Rotation & Hydration-safe States
  const [mounted, setMounted] = useState(false);
  const [activeTzIndex, setActiveTzIndex] = useState(0);
  const [currentTimes, setCurrentTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    setMounted(true);
    const updateTimes = () => {
      const times: Record<string, string> = {};
      TOURISM_TIMEZONES.forEach((item) => {
        try {
          times[item.id] = formatTimeForZone(item.tz, language);
        } catch (e) {
          times[item.id] = new Date().toLocaleTimeString();
        }
      });
      setCurrentTimes(times);
    };

    updateTimes();
    const clockInterval = setInterval(updateTimes, 1000);

    const rotateInterval = setInterval(() => {
      setActiveTzIndex((prev) => (prev + 1) % TOURISM_TIMEZONES.length);
    }, 5000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(rotateInterval);
    };
  }, [language]);

  const navigationItems = [
    { label: t.nav.home, id: 'home', href: '/' },
    { label: t.nav.destinations, id: 'destinations', href: '/destinations' },
    { label: t.nav.itineraries, id: 'itineraries', href: '/itineraries', hasDropdown: true },
    { label: t.nav.builder, id: 'builder', href: '/builder' },
    { label: t.nav.weather, id: 'weather', href: '/weather', hasDropdown: true },
    { label: t.nav.vehicles, id: 'vehicles', href: '/vehicles' },
    { label: t.nav.blog, id: 'blog', href: '/blog', hasDropdown: true },
    { label: t.nav.contact, id: 'contact', href: '/contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
    router.push(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-brand-green text-white shadow-xl transition-all duration-300">
      {/* Top Bar info */}
      <div className="hidden border-b border-white/10 bg-brand-green-dark py-2 text-xs md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left Contacts */}
          <div className="flex items-center space-x-6">
            <a href="tel:+923455544099" className="flex items-center space-x-1.5 hover:text-brand-apricot transition-colors">
              <Phone className="h-3.5 w-3.5 text-brand-apricot animate-pulse" />
              <span>{t.nav.support}</span>
            </a>
            <a href="mailto:info@northboundtours.pk" className="flex items-center space-x-1.5 hover:text-brand-apricot transition-colors">
              <Mail className="h-3.5 w-3.5 text-brand-apricot" />
              <span>info@northboundtours.pk</span>
            </a>
          </div>

          {/* Center Column: Tourism-Related Multiple Timezones Rotation with indicator dots */}
          <div className="flex items-center space-x-2.5 bg-white/5 border border-white/10 rounded-full px-3 py-1 text-[11px] select-none max-w-[350px] xl:max-w-[430px]">
            <Clock className="h-3.5 w-3.5 text-brand-apricot shrink-0 animate-pulse" />
            <div className="relative h-4 w-[200px] xl:w-[260px] flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTzIndex}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="absolute inset-0 flex items-center gap-1.5 text-slate-300 font-mono"
                >
                  <span className="text-[11px] shrink-0" role="img" aria-label="timezone-emoji">
                    {TOURISM_TIMEZONES[activeTzIndex].emoji}
                  </span>
                  <span className="font-semibold text-white shrink-0 truncate max-w-[85px] xl:max-w-none">
                    {language === 'zh' ? TOURISM_TIMEZONES[activeTzIndex].labelZh : TOURISM_TIMEZONES[activeTzIndex].labelEn}
                  </span>
                  <span className="text-white/30 shrink-0">·</span>
                  <span className="text-brand-apricot font-bold tracking-wider font-mono shrink-0">
                    {mounted ? (currentTimes[TOURISM_TIMEZONES[activeTzIndex].id] || '--:--') : '--:--'}
                  </span>
                  <span className="text-[9px] text-slate-400 font-medium truncate max-w-[70px] xl:max-w-none hidden xl:inline-block">
                    ({language === 'zh' ? TOURISM_TIMEZONES[activeTzIndex].descZh : TOURISM_TIMEZONES[activeTzIndex].descEn})
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Interactive Indication Dots */}
            <div className="flex items-center space-x-1 shrink-0 pl-1.5 border-l border-white/10">
              {TOURISM_TIMEZONES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTzIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeTzIndex 
                      ? 'w-3 bg-brand-apricot' 
                      : 'w-1.5 bg-white/15 hover:bg-white/40'
                  }`}
                  title={language === 'zh' ? TOURISM_TIMEZONES[idx].labelZh : TOURISM_TIMEZONES[idx].labelEn}
                />
              ))}
            </div>
          </div>

          {/* Right Gateway Message */}
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1 text-slate-300">
              <Map className="h-3.5 w-3.5 text-brand-apricot" />
              <span>{language === 'zh' ? '开启喀喇昆仑 & 喜马拉雅探索通道' : 'Gateway to Karakoram & Himalayas'}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="border-b border-white/5 bg-brand-green/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link 
            href="/"
            className="flex cursor-pointer items-center space-x-3 group"
            id="nav-logo-button"
          >
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-brand-apricot text-white shadow-md transition-transform duration-300 group-hover:rotate-12 group-active:scale-90">
              <Compass className="h-6 w-6 stroke-[2.5]" />
              <span className="absolute -top-1 -right-1 h-3 w-3 animate-ping rounded-full bg-white/50 opacity-75"></span>
            </div>
            <div>
              <div className="font-display text-xl font-extrabold tracking-tight md:text-2xl flex items-center gap-1.5">
                <span>NORTHBOUND</span>
                <span className="text-brand-apricot">TOURS</span>
              </div>
              <p className="text-[10px] uppercase tracking-wider text-slate-300 font-mono transition-colors group-hover:text-brand-apricot">{t.nav.navSub}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => {
              if (item.hasDropdown) {
                let isAnySubActive = false;
                if (item.id === 'itineraries') {
                  isAnySubActive = ['itineraries', 'explore-adventures', 'skiing', 'rafting', 'paragliding', 'cultural', 'trekking', 'honeymoon', 'mountaineering', 'festivals', 'buddhist', 'camping', 'women', 'gpx'].includes(activeView);
                } else if (item.id === 'weather') {
                  isAnySubActive = ['weather', 'map'].includes(activeView);
                } else if (item.id === 'blog') {
                  isAnySubActive = ['blog', 'visa', 'vlogger-hub'].includes(activeView);
                }

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(item.id)}
                    onMouseLeave={() => setDropdownOpen(null)}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setDropdownOpen(null)}
                      id={`nav-item-${item.id}`}
                      className={`px-4 py-2 rounded-lg font-display text-sm font-medium transition-all duration-300 relative select-none hover:scale-105 active:scale-95 flex items-center gap-1.5 ${
                        isAnySubActive 
                          ? 'text-brand-apricot bg-white/5 font-semibold font-bold' 
                          : 'text-slate-200 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${dropdownOpen === item.id ? 'rotate-180' : ''}`} />
                      {isAnySubActive && (
                        <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-brand-apricot rounded-full" />
                      )}
                    </Link>

                    {/* Dropdown Menu */}
                    {dropdownOpen === item.id && (
                      <div className="absolute left-0 mt-1 w-52 rounded-xl bg-brand-green-dark border border-white/10 shadow-2xl py-1.5 z-50">
                        {item.id === 'itineraries' && (
                          <>
                            <div className="relative group/sub">
                              <Link
                                href="/explore-adventures"
                                onClick={() => setDropdownOpen(null)}
                                className={`w-full text-left px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot flex items-center justify-between ${
                                  ['explore-adventures', 'skiing', 'rafting', 'paragliding'].includes(activeView) ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                                }`}
                              >
                                <span>{t.nav.exploreAdventures}</span>
                                <ChevronRight className="h-3 w-3" />
                              </Link>
                              
                              <div className="absolute left-full top-0 ml-1 w-52 rounded-xl bg-brand-green-dark border border-white/10 shadow-2xl py-1.5 z-50 hidden group-hover/sub:block">
                                <Link
                                  href="/skiing"
                                  onClick={() => setDropdownOpen(null)}
                                  className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${activeView === 'skiing' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'}`}
                                >
                                  Skiing
                                </Link>
                                <Link
                                  href="/rafting"
                                  onClick={() => setDropdownOpen(null)}
                                  className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${activeView === 'rafting' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'}`}
                                >
                                  Rafting
                                </Link>
                                <Link
                                  href="/paragliding"
                                  onClick={() => setDropdownOpen(null)}
                                  className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${activeView === 'paragliding' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'}`}
                                >
                                  Paragliding
                                </Link>
                              </div>
                            </div>
                            <Link
                              href="/trekking"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'trekking' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.trekking}
                            </Link>
                            <Link
                              href="/honeymoon"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'honeymoon' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.honeymoon}
                            </Link>
                            <Link
                              href="/mountaineering"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'mountaineering' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.mountaineering}
                            </Link>
                            <Link
                              href="/cultural"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'cultural' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.cultural}
                            </Link>
                            <Link
                              href="/festivals"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'festivals' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.festivals}
                            </Link>
                            <Link
                              href="/buddhist"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'buddhist' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.buddhist}
                            </Link>
                            <Link
                              href="/camping"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'camping' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.camping}
                            </Link>
                            <Link
                              href="/women"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'women' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.women}
                            </Link>
                            <Link
                              href="/gpx"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'gpx' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.gpx}
                            </Link>
                          </>
                        )}

                        {item.id === 'weather' && (
                          <>
                            <Link
                              href="/weather"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${activeView === 'weather' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'}`}
                            >
                              {t.nav.weather}
                            </Link>
                            <Link
                              href="/map"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${activeView === 'map' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'}`}
                            >
                              {t.nav.map}
                            </Link>
                          </>
                        )}
                        {item.id === 'blog' && (
                          <>
                            <Link
                              href="/blog"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'blog' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.blog}
                            </Link>
                            <Link
                              href="/visa"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'visa' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.visa}
                            </Link>
                            <Link
                              href="/vlogger-hub"
                              onClick={() => setDropdownOpen(null)}
                              className={`block px-4 py-2.5 text-xs font-display font-medium transition-colors hover:bg-white/5 hover:text-brand-apricot ${
                                activeView === 'vlogger-hub' ? 'text-brand-apricot font-bold bg-white/5' : 'text-slate-200'
                              }`}
                            >
                              {t.nav.vloggerHub}
                            </Link>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = activeView === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  id={`nav-item-${item.id}`}
                  className={`px-4 py-2 rounded-lg font-display text-sm font-medium transition-all duration-300 relative select-none hover:scale-105 active:scale-95 flex items-center ${
                    isActive 
                      ? 'text-brand-apricot bg-white/5 font-semibold font-bold' 
                      : 'text-slate-200 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-brand-apricot rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Call To Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Language Switcher Desktop */}
            <button
              onClick={toggleLanguage}
              id="language-switcher-desktop"
              className="group/lang relative flex items-center justify-center px-3 py-1.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 hover:border-brand-apricot/30 active:scale-95 transition-all text-xs font-semibold tracking-wider font-mono gap-1.5 text-slate-100"
              title={language === 'en' ? 'Switch to Simplified Chinese' : '切换至英文'}
            >
              <Languages className="h-3.5 w-3.5 text-brand-apricot transition-transform group-hover/lang:rotate-45" />
              <span className={language === 'en' ? 'text-brand-apricot font-bold' : 'text-slate-300'}>EN</span>
              <span className="text-white/20">/</span>
              <span className={language === 'zh' ? 'text-brand-apricot font-bold' : 'text-slate-300'}>中文</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => setFavoritesDrawerOpen(true)}
              id="wishlist-trigger"
              className="relative p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-red-400 transition-all active:scale-95 flex items-center"
              title={t.nav.favorites}
            >
              <Heart className={`h-5 w-5 transition-transform hover:scale-110 ${selectedFavoriteCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {selectedFavoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-apricot text-[10px] font-bold text-white shadow-inner animate-pulse">
                  {selectedFavoriteCount}
                </span>
              )}
            </button>

            {/* Book Now Button */}
            <button
              onClick={() => openBookingModal()}
              id="header-booking-button"
              className="custom-button-action px-6 py-2.5 rounded-xl bg-brand-apricot text-white font-display text-sm font-bold shadow-lg hover:bg-brand-apricot-dark hover:shadow-brand-apricot/20 active:scale-95 transition-all flex items-center space-x-2"
            >
              <Calendar className="h-4 w-4" />
              <span>{language === 'zh' ? '预订行程' : 'Book Expedition'}</span>
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="flex lg:hidden items-center space-x-2">
            {/* Language Switcher Mobile */}
            <button
              onClick={toggleLanguage}
              id="language-switcher-mobile"
              className="flex items-center justify-center px-2.5 py-1.5 rounded-lg border border-white/20 bg-white/5 active:scale-95 transition-all text-xs font-semibold tracking-wider font-mono gap-1 text-slate-100"
            >
              <Languages className="h-3.5 w-3.5 text-brand-apricot" />
              <span className="text-slate-200 uppercase">{language === 'en' ? 'ZH' : 'EN'}</span>
            </button>

            {/* Wishlist Button Mobile */}
            <button
              onClick={() => setFavoritesDrawerOpen(true)}
              id="mobile-wishlist-trigger"
              className="relative p-2 rounded-lg bg-white/5 text-slate-200 hover:text-red-400 active:scale-95"
            >
              <Heart className={`h-5 w-5 ${selectedFavoriteCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {selectedFavoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-apricot text-[9px] font-bold text-white">
                  {selectedFavoriteCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 active:scale-95 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden bg-brand-green border-t border-white/5 px-4 pt-3 pb-6 space-y-3 transition-all duration-300 animate-fade-in-up">
          <nav className="flex flex-col space-y-1">
            {navigationItems.map((item) => {
              if (item.hasDropdown) {
                let isAnySubActive = false;
                if (item.id === 'itineraries') {
                  isAnySubActive = ['itineraries', 'explore-adventures', 'skiing', 'rafting', 'paragliding', 'cultural', 'trekking', 'honeymoon', 'mountaineering', 'festivals', 'buddhist', 'camping', 'women', 'gpx'].includes(activeView);
                } else if (item.id === 'weather') {
                  isAnySubActive = ['weather', 'map'].includes(activeView);
                } else if (item.id === 'blog') {
                  isAnySubActive = ['blog', 'visa', 'vlogger-hub'].includes(activeView);
                }

                return (
                  <div key={item.id} className="space-y-0.5">
                    <button
                      onClick={() => setMobileDropdownOpen(mobileDropdownOpen === item.id ? null : item.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg font-display text-base font-medium transition-all ${
                        isAnySubActive 
                          ? 'text-brand-apricot bg-white/10 font-bold' 
                          : 'text-slate-200 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${mobileDropdownOpen === item.id ? 'rotate-180' : ''}`} />
                    </button>

                    {mobileDropdownOpen === item.id && (
                      <div className="pl-6 space-y-0.5 border-l border-white/10 ml-4 animate-fade-in-down">
                        {item.id === 'itineraries' && (
                          <>
                            <Link
                              href="/explore-adventures"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                ['explore-adventures', 'skiing', 'rafting', 'paragliding'].includes(activeView)
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.exploreAdventures}
                            </Link>
                            
                            <div className="pl-4 space-y-0.5 border-l border-white/10 ml-4 mb-2">
                              <Link
                                href="/skiing"
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${activeView === 'skiing' ? 'text-brand-apricot bg-white/10 font-bold' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                              >
                                Skiing
                              </Link>
                              <Link
                                href="/rafting"
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${activeView === 'rafting' ? 'text-brand-apricot bg-white/10 font-bold' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                              >
                                Rafting
                              </Link>
                              <Link
                                href="/paragliding"
                                onClick={() => setMobileMenuOpen(false)}
                                className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${activeView === 'paragliding' ? 'text-brand-apricot bg-white/10 font-bold' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                              >
                                Paragliding
                              </Link>
                            </div>
                            <Link
                              href="/trekking"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'trekking'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.trekking}
                            </Link>
                            <Link
                              href="/honeymoon"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'honeymoon'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.honeymoon}
                            </Link>
                            <Link
                              href="/mountaineering"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'mountaineering'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.mountaineering}
                            </Link>
                            <Link
                              href="/cultural"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'cultural'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.cultural}
                            </Link>
                            <Link
                              href="/festivals"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'festivals'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.festivals}
                            </Link>
                            <Link
                              href="/buddhist"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'buddhist'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.buddhist}
                            </Link>
                            <Link
                              href="/camping"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'camping'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.camping}
                            </Link>
                            <Link
                              href="/women"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'women'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.women}
                            </Link>
                            <Link
                              href="/gpx"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'gpx'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.gpx}
                            </Link>
                          </>
                        )}

                        {item.id === 'weather' && (
                          <>
                            <Link
                              href="/weather"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'weather'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.weather}
                            </Link>
                            <Link
                              href="/map"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'map'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.map}
                            </Link>
                          </>
                        )}
                        {item.id === 'blog' && (
                          <>
                            <Link
                              href="/blog"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'blog'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.blog}
                            </Link>
                            <Link
                              href="/visa"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'visa'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.visa}
                            </Link>
                            <Link
                              href="/vlogger-hub"
                              onClick={() => setMobileMenuOpen(false)}
                              className={`block px-4 py-2 rounded-lg font-display text-sm transition-all ${
                                activeView === 'vlogger-hub'
                                  ? 'text-brand-apricot bg-white/10 font-bold'
                                  : 'text-slate-300 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t.nav.vloggerHub}
                            </Link>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = activeView === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-display text-base font-medium transition-all ${
                    isActive 
                      ? 'text-brand-apricot bg-white/10 font-bold' 
                      : 'text-slate-200 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openBookingModal();
              }}
              className="w-full py-3 rounded-xl bg-brand-apricot text-white font-display text-base font-bold shadow-lg hover:bg-brand-apricot-dark active:scale-95 transition-all flex items-center justify-center space-x-2"
            >
              <Calendar className="h-5 w-5" />
              <span>{language === 'zh' ? '预订行程' : 'Book Expedition'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
