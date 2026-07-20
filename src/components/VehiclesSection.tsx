'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, Users, ShieldCheck, Check, Calendar, MapPin, Info, 
  Sparkles, X, ChevronRight, Wind, Fuel, Sliders, ArrowRight,
  Wrench, Gauge, Armchair, HelpCircle
} from 'lucide-react';

interface Vehicle {
  id: string;
  name: string;
  category: 'suv' | 'van' | 'jeep' | 'coach';
  categoryLabel: string;
  capacity: string;
  transmission: 'Manual' | 'Automatic';
  engine: string;
  groundClearance: string;
  pricePerDay: string;
  image: string;
  description: string;
  highlights: string[];
  specs: {
    label: string;
    value: string;
  }[];
}

const VEHICLES_DATA: Vehicle[] = [
  {
    id: 'prado',
    name: 'Toyota Land Cruiser Prado 4x4 (TZ/TX)',
    category: 'suv',
    categoryLabel: 'Luxury SUV',
    capacity: '4-5 Guests',
    transmission: 'Automatic',
    engine: '3.0L Intercooled Turbo Diesel',
    groundClearance: '220mm (High clearance)',
    pricePerDay: '$120',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    description: 'Perfect for executive touring, small family VIP travels, and comfortable paved & gravel journeys across the High Karakoram Highway, Shigar, and Deosai Plains.',
    highlights: ['All-Wheel Drive with Diff Low Gear', 'Reinforced Roof Carrier for Luggage', 'Dual-Zone Air Conditioning', 'Spacious Leather Seating & Sunroof'],
    specs: [
      { label: 'Transmission', value: 'Automatic (Tiptronic)' },
      { label: 'Engine', value: '3.0L Diesel TZ' },
      { label: 'Luggage Capacity', value: '4 Large Suite Bags' },
      { label: 'Safety Systems', value: 'Dual Airbags, ABS, VSC' }
    ]
  },
  {
    id: 'grand-cabin',
    name: 'Toyota HiAce Grand Cabin (High-Roof)',
    category: 'van',
    categoryLabel: 'Executive Commuter Van',
    capacity: '12-14 Guests',
    transmission: 'Automatic',
    engine: '2.7L VVT-i Petrol',
    groundClearance: '185mm (Standard Valley)',
    pricePerDay: '$145',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
    description: 'The absolute standard for family expeditions or friendly groups traveling along the scenic Karakoram Highway. Delivers extreme legroom, panoramic windows, and ultimate reliability.',
    highlights: ['Deluxe Reclining Seats', 'Dedicated Overhead AC vents for each guest', 'Immense high-roof headroom (walk-in clearance)', 'Spacious rear cargo fold-away system'],
    specs: [
      { label: 'Transmission', value: 'Automatic' },
      { label: 'Engine', value: '2.7L Premium EFI' },
      { label: 'Air Conditioner', value: 'Dual Front & Rear Climate' },
      { label: 'Entertainment', value: 'LCD display & Bluetooth Audio' }
    ]
  },
  {
    id: 'willys-jeep',
    name: 'Willys Retro 4x4 Mountain Jeep (Open Top)',
    category: 'jeep',
    categoryLabel: 'Extreme Off-Road Jeep',
    capacity: '4 Guests',
    transmission: 'Manual',
    engine: '2.2L High-Torque Custom',
    groundClearance: '240mm (Beast Mode)',
    pricePerDay: '$80',
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=800&q=80',
    description: 'The legendary off-roader configured exclusively for raw rocky terrain, including the hair-raising Raikot Bridge cliffside trail heading towards Fairy Meadows and Naltar Valley lakes.',
    highlights: ['360° Open Air Panoramic views', 'Extreme low-ratio 4WD crawler gearbox', 'Veteran indigenous mountain pilot included', 'Heavy-duty steel crash-bars'],
    specs: [
      { label: 'Transmission', value: '5-Speed Heavy Duty Manual' },
      { label: 'Suspension', value: 'Reinforced Multi-Leaf Springs' },
      { label: 'Clearance', value: '240mm' },
      { label: 'Terrain Capability', value: 'Rocky rivers, steep gravel cliffs' }
    ]
  },
  {
    id: 'coaster-salon',
    name: 'Toyota Coaster Royal Salon (Executive)',
    category: 'coach',
    categoryLabel: 'Luxury Tour Coach',
    capacity: '22-29 Guests',
    transmission: 'Manual',
    engine: '4.2L Multi-Valve Diesel',
    groundClearance: '190mm',
    pricePerDay: '$220',
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=800&q=80',
    description: 'Elegantly caters to corporate groups, university field research squads, and large domestic tourist clusters seeking safe, coordinated, unified cruises all over Pakistan.',
    highlights: ['Interactive PA System with hand-mic', 'Pneumatic passenger folding doors', 'Dual-shock premium chassis dampening', 'Individual reading lighting modules'],
    specs: [
      { label: 'Transmission', value: '6-Speed Manual' },
      { label: 'Safety', value: 'Pneumatic emergency safety brakes' },
      { label: 'Comfort', value: 'Full micro-velvet upholstery' },
      { label: 'AC System', value: 'Heavy Roof-mounted Chiller' }
    ]
  },
  {
    id: 'hilux-revo',
    name: 'Toyota Hilux Revo Double-Cabin 4x4',
    category: 'suv',
    categoryLabel: 'Expedition Support Pick-up',
    capacity: '4 Guests + 1-Ton Cargo',
    transmission: 'Automatic',
    engine: '2.8L Sigma-4 Turbo Diesel',
    groundClearance: '225mm',
    pricePerDay: '$130',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80',
    description: 'Crucial support workhorse carrying high-altitude base-camp tents, mountaineering hardware, portable gas-canisters, kitchen kits, and base-camp logistics safely forward of tarmac roadheads.',
    highlights: ['Deep water snorkel air-intake', 'Reinforced steel rear cabin cage', 'Built-in heavy-duty towing winches', 'Offroad bull-bars and LED spot-arrays'],
    specs: [
      { label: 'Transmission', value: '6-speed Auto with sequential shift' },
      { label: 'Fuel System', value: 'CRDi Common Rail Direct Diesel' },
      { label: 'Cargo Cage', value: 'Weather-tight locked hard canopy' },
      { label: 'Diff Lock', value: 'Electronic Locking Rear Differential' }
    ]
  }
];

import { TRANSLATIONS, VEHICLES_DATA_TRANSLATIONS } from '../data/translations';

export default function VehiclesSection({ language = 'en' }: { language?: 'en' | 'zh' }) {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  
  // Custom states for the inline vehicle booking inquiry module
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    vehicleId: '',
    startDate: '',
    days: '3',
    destination: '',
    driverRequirement: 'with-driver', // 'with-driver' or 'self-drive-permitted-vetted'
    notes: ''
  });

  const [bookingSuccess, setBookingSuccess] = useState<any>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const t = TRANSLATIONS[language];

  const translatedVehicles = VEHICLES_DATA.map((v) => {
    const translation = VEHICLES_DATA_TRANSLATIONS[language]?.find((tr) => tr.id === v.id);
    if (!translation) return v;
    return {
      ...v,
      name: translation.name,
      categoryLabel: translation.categoryLabel,
      description: translation.description,
      highlights: translation.highlights,
      specs: translation.specs
    };
  });

  const filteredVehicles = activeFilter === 'all' 
    ? translatedVehicles 
    : translatedVehicles.filter(v => v.category === activeFilter);

  const handleBookVehicleClick = (vehicle: Vehicle) => {
    setFormData(prev => ({
      ...prev,
      vehicleId: vehicle.id
    }));
    document.getElementById('vehicle-booking-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      errors.fullName = language === 'zh' ? '姓名是必填项' : 'Full Name is required';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.email = language === 'zh' ? '请输入有效的电子邮件' : 'Valid Email is required';
    }
    if (!formData.phone.trim()) {
      errors.phone = language === 'zh' ? '联系 WhatsApp 电话是必填项' : 'Contact WhatsApp phone is required';
    }
    if (!formData.vehicleId) {
      errors.vehicleId = language === 'zh' ? '请选择车队车辆' : 'Please select a fleet vehicle';
    }
    if (!formData.startDate) {
      errors.startDate = language === 'zh' ? '请选择启程日期' : 'Please specify departure date';
    }
    if (!formData.destination.trim()) {
      errors.destination = language === 'zh' ? '请填写期望的目的地山谷' : 'Valley destination is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const chosenVehicle = translatedVehicles.find(v => v.id === formData.vehicleId);
    const mockRef = 'NBT-FLEET-' + Math.floor(100000 + Math.random() * 900000);
    
    setBookingSuccess({
      ref: mockRef,
      vehicleName: chosenVehicle?.name || 'Selected Vehicle',
      vehiclePrice: chosenVehicle?.pricePerDay || '$120',
      fullName: formData.fullName,
      startDate: formData.startDate,
      days: formData.days,
      destination: formData.destination,
      driverRequirement: formData.driverRequirement === 'with-driver' ? 'Indigenously certified mountain pilot included' : 'Self-Drive (subject to severe high-altitude road orientation vetting)'
    });

    // Save mock booking to overall storage
    const existingStr = localStorage.getItem('apricot_bookings') || '[]';
    try {
      const parsed = JSON.parse(existingStr);
      parsed.push({
        ref: mockRef,
        tourTitle: `${chosenVehicle?.name} Rental (${formData.days} Days)`,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        date: formData.startDate,
        guests: 1,
        specialRequests: `Valley rental for destination: ${formData.destination}. Guidance: ${formData.driverRequirement === 'with-driver' ? 'With driver' : 'Self-drive'}`
      });
      localStorage.setItem('apricot_bookings', JSON.stringify(parsed));
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      vehicleId: '',
      startDate: '',
      days: '3',
      destination: '',
      driverRequirement: 'with-driver',
      notes: ''
    });
    setBookingSuccess(null);
  };

  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Elegant Top Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-widest font-extrabold text-brand-apricot block">
            {t.fleet.badge}
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-brand-green">
            {t.fleet.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
            {t.fleet.desc}
          </p>
        </div>

        {/* Dynamic Category Sliders & Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto bg-slate-200/60 p-1.5 rounded-2xl border border-slate-200">
          {[
            { label: t.fleet.allFleet, id: 'all' },
            { label: t.fleet.luxurySuv, id: 'suv' },
            { label: language === 'zh' ? '商务车 & 面包车' : 'Commuters & Vans', id: 'van' },
            { label: t.fleet.offroad, id: 'jeep' },
            { label: t.fleet.tourCoaches, id: 'coach' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setActiveFilter(btn.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-display font-extrabold transition-all outline-none cursor-pointer ${
                activeFilter === btn.id
                  ? 'bg-brand-green text-white shadow-sm'
                  : 'text-slate-650 hover:text-brand-green hover:bg-slate-100/50'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Grid of Vehicles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map(vehicle => (
            <motion.div
              layout
              key={vehicle.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-150 shadow-xs hover:shadow-lg transition-all flex flex-col group"
            >
              {/* Media Image Header */}
              <div className="h-52 w-full relative overflow-hidden bg-slate-200">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Meta Overlay */}
                <div className="absolute top-4 left-4 bg-brand-green/90 text-white text-[10px] uppercase font-mono tracking-wider font-extrabold px-3 py-1.5 rounded-xl shadow-md border border-white/10">
                  {vehicle.categoryLabel}
                </div>

                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-xs text-brand-green font-display font-black text-sm px-3.5 py-1.5 rounded-xl shadow-md border border-slate-100 flex items-center gap-1">
                  <span className="text-brand-apricot font-extrabold">{vehicle.pricePerDay}</span>
                  <span className="text-[10px] text-slate-500 font-normal">/ day</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-black text-lg text-brand-green leading-snug group-hover:text-brand-apricot transition-colors line-clamp-1">
                    {vehicle.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans line-clamp-2">
                    {vehicle.description}
                  </p>
                </div>

                {/* Grid quick specs */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-slate-550 font-sans text-[10px] font-bold">
                  <div className="flex flex-col items-center justify-center bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <Users className="h-4 w-4 text-brand-apricot mb-1 shrink-0" />
                    <span>{vehicle.capacity}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <Gauge className="h-4 w-4 text-brand-apricot mb-1 shrink-0" />
                    <span className="text-center leading-tight">{vehicle.transmission}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <Fuel className="h-4 w-4 text-brand-apricot mb-1 shrink-0" />
                    <span className="text-center leading-tight truncate max-w-full">{vehicle.engine.split(' ')[0]}</span>
                  </div>
                </div>

                {/* Features highlight ticks */}
                <ul className="space-y-1.5 text-xs text-slate-600 font-sans">
                  {vehicle.highlights.slice(0, 3).map((hl, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded-full bg-brand-green-light text-brand-green flex items-center justify-center shrink-0">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </div>
                      <span className="truncate">{hl}</span>
                    </li>
                  ))}
                </ul>

                {/* Card Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-3">
                  <button
                    onClick={() => setSelectedVehicle(vehicle)}
                    className="px-3 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-display font-bold text-xs hover:bg-slate-50 transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>Full Specs</span>
                    <HelpCircle className="h-3.5 w-3.5" />
                  </button>

                  <button
                    onClick={() => handleBookVehicleClick(vehicle)}
                    className="px-3 py-2.5 rounded-xl bg-brand-green hover:bg-brand-green-dark text-white font-display font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1 shadow-md hover:shadow-brand-green/10"
                  >
                    <span>Book Rental</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Large Aesthetic Showcase / Trust Banner */}
        <div className="bg-brand-green text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl border border-white/5">
          <div className="absolute top-0 right-0 transform translate-x-20 -translate-y-20 opacity-5 pointer-events-none">
            <Wrench className="h-80 w-80 text-white" />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[10px] font-mono tracking-widest font-extrabold text-brand-apricot uppercase block">
                Safety Vetting Certificate
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl leading-snug">
                Strict Pro-Level Mountain Maintenance Standards
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                Unlike local transport unions whose cars are rented raw, our fleet undergoes an exclusive 48-item mechanical checklist before every mountain route assignment. We monitor brake fluid water boiling points, dual transfer-gear fluids, high-altitude cooling system gaskets, and specify only premium off-road tread-depth tires.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-[10px] font-mono font-bold tracking-wider uppercase text-slate-200">
                <span className="flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-apricot" /> Spare Parts redundancy
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-apricot" /> Redundant GPS trackers
                </span>
                <span className="flex items-center gap-1.5 bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-apricot" /> 24/7 Satellite rescue linkup
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <p className="text-2xl font-display font-black text-brand-apricot">0%</p>
                <p className="text-[10px] uppercase text-slate-400 font-mono mt-1">Breakdown Ratio 2024-2025</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <p className="text-2xl font-display font-black text-brand-apricot">25+</p>
                <p className="text-[10px] uppercase text-slate-400 font-mono mt-1">Years Average Driver Exp</p>
              </div>
            </div>
          </div>
        </div>

        {/* INLINE CORE FLEET INQUIRY MODULE */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 sm:p-10 shadow-sm max-w-3xl mx-auto space-y-8" id="vehicle-booking-anchor">
          <div className="text-center space-y-1">
            <span className="text-[10px] font-mono font-extrabold text-brand-apricot uppercase tracking-widest block">
              Flexible Rental Inquiry
            </span>
            <h3 className="font-display font-black text-2xl text-brand-green">
              Charter Fleet Booking Engine
            </h3>
            <p className="text-xs text-slate-500 font-sans">
              Enter details below. Our transit division desk reaches out via email/WhatsApp within 4 hours with final logistics proposals.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!bookingSuccess ? (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* Visual Select Box for vehicleId */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                    Select Fleet Vehicle *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {translatedVehicles.map(v => (
                      <div
                        key={v.id}
                        onClick={() => setFormData(prev => ({ ...prev, vehicleId: v.id }))}
                        className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all flex items-center gap-3.5 group ${
                          formData.vehicleId === v.id
                            ? 'border-brand-green bg-brand-green-light shadow-xs'
                            : 'border-slate-200 hover:border-brand-green/30 bg-slate-50'
                        }`}
                      >
                        <img 
                          src={v.image} 
                          alt={v.name} 
                          className="h-12 w-16 object-cover rounded-xl shadow-xs shrink-0" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <p className="font-display font-extrabold text-xs text-brand-green group-hover:text-brand-apricot transition-colors truncate">
                            {v.name.split(' (')[0]}
                          </p>
                          <p className="text-[9px] text-slate-400 font-mono mt-0.5">
                            Rate: <span className="text-brand-apricot font-extrabold">{v.pricePerDay}</span> / day
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {formErrors.vehicleId && (
                    <p className="text-xs text-red-500 font-semibold font-mono mt-1">{formErrors.vehicleId}</p>
                  )}
                </div>

                {/* Guest General Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Johnathan Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                    />
                    {formErrors.fullName && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.fullName}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. jdoe@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                    />
                    {formErrors.email && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.email}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                      WhatsApp Contact *
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 555-019-2831"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                    />
                    {formErrors.phone && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.phone}</p>}
                  </div>
                </div>

                {/* Schedule Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                      Departure Date *
                    </label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                    />
                    {formErrors.startDate && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.startDate}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                      Rental Length
                    </label>
                    <select
                      value={formData.days}
                      onChange={(e) => setFormData(prev => ({ ...prev, days: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800 font-sans"
                    >
                      <option value="1">1 Day (Local Shuttling)</option>
                      <option value="3">3 Days (Valley Cruising)</option>
                      <option value="5">5 Days (Full Skardu & Shigar)</option>
                      <option value="7">7 Days (Hunza Passu Cones Circular)</option>
                      <option value="12">12 Days (Complete Northern loop)</option>
                      <option value="20">20+ Days (Expedition Logistic Support)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                      Target Valleys *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Hunza, Skardu, Deosai"
                      value={formData.destination}
                      onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                    />
                    {formErrors.destination && <p className="text-[10px] text-red-500 font-semibold mt-1">{formErrors.destination}</p>}
                  </div>
                </div>

                {/* Driver Requirement custom segments */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                    Driver Services Preference
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className={`block p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      formData.driverRequirement === 'with-driver'
                        ? 'border-brand-green bg-brand-green-light'
                        : 'border-slate-200 hover:border-brand-green/10'
                    }`}>
                      <input
                        type="radio"
                        name="driverRequirement"
                        value="with-driver"
                        checked={formData.driverRequirement === 'with-driver'}
                        onChange={() => setFormData(prev => ({ ...prev, driverRequirement: 'with-driver' }))}
                        className="sr-only"
                      />
                      <span className="font-display font-bold text-xs text-brand-green block">With Certified Mountain Pilot</span>
                      <span className="text-[10px] text-slate-500 block leading-normal mt-1 font-sans">
                        Highly recommended. Extreme high altitude tracks demand specialized local reflexes. Driver board and meals handled fully by us.
                      </span>
                    </label>

                    <label className={`block p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      formData.driverRequirement === 'self-drive-permitted-vetted'
                        ? 'border-brand-green bg-brand-green-light'
                        : 'border-slate-200 hover:border-brand-green/10'
                    }`}>
                      <input
                        type="radio"
                        name="driverRequirement"
                        value="self-drive-permitted-vetted"
                        checked={formData.driverRequirement === 'self-drive-permitted-vetted'}
                        onChange={() => setFormData(prev => ({ ...prev, driverRequirement: 'self-drive-permitted-vetted' }))}
                        className="sr-only"
                      />
                      <span className="font-display font-bold text-xs text-brand-green block">Self-Drive Vetted Vehicle Hire</span>
                      <span className="text-[10px] text-slate-500 block leading-normal mt-1 font-sans">
                        Requires verified off-road active license submission, local security deposit, and structured orientation vetting before keys are handed over.
                      </span>
                    </label>
                  </div>
                </div>

                {/* Special requests messages */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block font-mono">
                    Special Cargo / Itinerary specifications
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide details on camera arrays, heavy satellite batteries, expedition gear boxes, or requests for English-speaking porter drivers..."
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-green text-slate-800"
                  />
                </div>

                {/* Submit action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="custom-button-action w-full py-4 rounded-xl bg-brand-apricot hover:bg-brand-apricot-dark text-white font-display font-medium text-sm tracking-wide shadow-lg hover:shadow-brand-apricot/20 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Sparkles className="h-4.5 w-4.5" />
                    <span>Submit Fleet Charter Request</span>
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-8 bg-brand-green-light border border-brand-green/20 rounded-3xl text-center space-y-6 max-w-xl mx-auto shadow-inner"
              >
                <div className="h-16 w-16 bg-brand-green text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                  <Check className="h-8 w-8 stroke-[3]" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-black text-2xl text-brand-green">Charter Request Logged!</h4>
                  <p className="text-xs text-slate-600 font-sans max-w-md mx-auto leading-relaxed">
                    Hello <span className="font-bold text-slate-800">{bookingSuccess.fullName}</span>! Your private vehicle rental inquiry has been securely stored with the logistics control division.
                  </p>
                </div>

                {/* Reservation Voucher Grid */}
                <div className="border border-brand-green/10 bg-white/70 p-5 rounded-2xl text-left space-y-2.5 text-xs font-sans shadow-sm">
                  <div className="flex justify-between pb-2 border-b border-slate-100 text-[10px] font-mono val-pair">
                    <span className="text-slate-400 uppercase font-bold">Voucher Code Reference</span>
                    <span className="text-brand-apricot font-extrabold">{bookingSuccess.ref}</span>
                  </div>
                  <div className="flex justify-between val-pair">
                    <span className="text-slate-500">Selected Vehicle</span>
                    <span className="font-extrabold text-slate-800 text-right">{bookingSuccess.vehicleName}</span>
                  </div>
                  <div className="flex justify-between val-pair">
                    <span className="text-slate-500">Valleys target</span>
                    <span className="font-bold text-slate-800 text-right">{bookingSuccess.destination}</span>
                  </div>
                  <div className="flex justify-between val-pair">
                    <span className="text-slate-500">Voucher duration</span>
                    <span className="font-bold text-slate-800">{bookingSuccess.days} Days / starting {bookingSuccess.startDate}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-100 text-[10px] font-mono leading-normal text-slate-500 val-pair">
                    <span>Guidance services</span>
                    <span className="font-extrabold text-brand-green">{bookingSuccess.driverRequirement}</span>
                  </div>
                </div>

                <div className="pt-2 text-center text-[10px] text-slate-400 font-mono italic">
                  *Our dispatcher will ring or text your WhatsApp number within 4 hours. Thank you!
                </div>

                <button
                  onClick={handleResetForm}
                  className="px-6 py-2.5 bg-brand-green hover:bg-brand-green-dark text-white text-xs font-display font-bold rounded-xl active:scale-95 transition-all cursor-pointer"
                >
                  Configure another vehicle
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* FULL VEHICLE DETAIL POPUP MODAL */}
      <AnimatePresence>
        {selectedVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              className="fixed inset-0 bg-brand-green-dark/80 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVehicle(null)}
            />
            <motion.div 
              className="bg-white text-slate-800 rounded-3xl overflow-hidden shadow-2xl relative border border-slate-150 max-w-2xl w-full z-10 flex flex-col max-h-[90vh]"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.35 }}
            >
              {/* Media banner inside modal */}
              <div className="h-60 w-full relative bg-slate-200 shrink-0">
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Close Button overlay */}
                <button 
                  onClick={() => setSelectedVehicle(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/65 hover:bg-black/80 text-white active:scale-90 transition-all cursor-pointer shadow-md"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute bottom-4 left-4 bg-brand-green text-white text-[10px] uppercase font-mono tracking-widest font-extrabold px-3 py-1.5 rounded-xl border border-white/10 shadow-lg">
                  {selectedVehicle.categoryLabel}
                </div>

                <div className="absolute bottom-4 right-4 bg-white text-brand-green font-display font-black text-base px-4 py-2 rounded-xl shadow-lg border border-slate-100">
                  <span className="text-brand-apricot font-extrabold">{selectedVehicle.pricePerDay}</span>
                  <span className="text-xs text-slate-500 font-normal"> / day</span>
                </div>
              </div>

              {/* Scrollable specs body */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-left">
                <div className="space-y-2">
                  <h3 className="font-display font-black text-2xl text-brand-green leading-snug">
                    {selectedVehicle.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
                    {selectedVehicle.description}
                  </p>
                </div>

                {/* Complete technical specification table */}
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-brand-apricot font-extrabold flex items-center gap-1.5">
                    <Sliders className="h-4 w-4" /> Technical Specifications
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center space-y-1">
                      <span className="text-[9px] text-slate-400 block font-mono font-bold uppercase">Guest Capacity</span>
                      <span className="font-display font-black text-xs text-brand-green">{selectedVehicle.capacity}</span>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center space-y-1">
                      <span className="text-[9px] text-slate-400 block font-mono font-bold uppercase">Transmission</span>
                      <span className="font-display font-black text-xs text-brand-green">{selectedVehicle.transmission}</span>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center space-y-1">
                      <span className="text-[9px] text-slate-400 block font-mono font-bold uppercase">Engine Setup</span>
                      <span className="font-display font-black text-[10px] text-brand-green leading-tight block">{selectedVehicle.engine.split(' ')[0]} Turbo</span>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 text-center space-y-1">
                      <span className="text-[9px] text-slate-400 block font-mono font-bold uppercase">Ground Clearance</span>
                      <span className="font-display font-black text-xs text-brand-green font-mono">{selectedVehicle.groundClearance}</span>
                    </div>
                  </div>
                </div>

                {/* Additional detailed key pairs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 pt-2 border-t border-slate-100 font-sans text-xs">
                  {selectedVehicle.specs.map((item, i) => (
                    <div key={i} className="flex justify-between py-1.5 border-b border-slate-100/50">
                      <span className="text-slate-500 font-medium">{item.label}</span>
                      <span className="font-extrabold text-slate-800">{item.value}</span>
                    </div>
                  ))}
                </div>

                {/* Built-in high-altitude utility highlights */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-brand-apricot font-extrabold flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" /> Transit Amenities & Inclusions
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs text-slate-650 font-sans">
                    {selectedVehicle.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 bg-brand-green-light px-3 py-2 rounded-xl border border-brand-green/5">
                        <Check className="h-4 w-4 text-brand-green stroke-[3] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky bottom modal actions container */}
              <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50 shrink-0 flex items-center justify-between gap-4">
                <button
                  onClick={() => setSelectedVehicle(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 hover:text-slate-800 font-display font-bold text-xs text-slate-600 tracking-wider transition-all cursor-pointer"
                >
                  Close Window
                </button>

                <button
                  onClick={() => {
                    const vehicle = selectedVehicle;
                    setSelectedVehicle(null);
                    handleBookVehicleClick(vehicle);
                  }}
                  className="px-6 py-2.5 bg-brand-green hover:bg-brand-green-dark text-white font-display font-bold text-xs rounded-xl active:scale-95 transition-all cursor-pointer flex items-center gap-1.5 shadow-md hover:shadow-brand-green/10"
                >
                  <span>Book Securely Now</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
