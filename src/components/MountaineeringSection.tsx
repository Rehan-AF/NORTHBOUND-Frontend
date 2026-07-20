'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mountain, Map, ShieldAlert, Navigation, 
  MapPin, Wind, Snowflake, Download, 
  Tent, ArrowRight, Anchor, Star, Info,
  CheckCircle2, AlertTriangle, Crosshair
} from 'lucide-react';

import { useBooking } from './providers/BookingProvider';
import { useLanguage } from './providers/LanguageProvider';

interface MountaineeringSectionProps {
  language?: 'en' | 'zh';
  onBook?: (tourId: string, tourTitle: string) => void;
}

const PEAKS_8000 = [
  { id: 'k2', name: 'K2 (Chogori)', eleM: 8611, eleF: 28251, range: 'Karakoram', window: 'Jun - Aug', grade: 'Extreme (ED)', desc: 'The King of Mountains', img: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&q=80&w=800' },
  { id: 'nanga', name: 'Nanga Parbat', eleM: 8126, eleF: 26660, range: 'Himalaya', window: 'Jun - Aug', grade: 'Extreme (ED)', desc: 'The Diamer / Rupal Face', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800' },
  { id: 'g1', name: 'Gasherbrum I', eleM: 8080, eleF: 26509, range: 'Karakoram', window: 'Jun - Aug', grade: 'Very Hard (TD)', desc: 'Hidden Peak', img: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=800' },
  { id: 'broad', name: 'Broad Peak', eleM: 8051, eleF: 26414, range: 'Karakoram', window: 'Jun - Aug', grade: 'Hard (D+)', desc: 'Faichan Kangri', img: 'https://images.unsplash.com/photo-1483728150334-9256247345b5?auto=format&fit=crop&q=80&w=800' },
  { id: 'g2', name: 'Gasherbrum II', eleM: 8035, eleF: 26362, range: 'Karakoram', window: 'Jun - Aug', grade: 'Hard (D)', desc: 'The most accessible 8000m peak', img: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&q=80&w=800' }
];

const PEAKS_7000 = [
  { id: 'g3', name: 'Gasherbrum III', eleM: 7952, eleF: 26089, range: 'Karakoram', window: 'Jun - Aug', grade: 'Very Hard (TD)', desc: 'The highest sub-peak', img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=800' },
  { id: 'masherbrum', name: 'Masherbrum (K1)', eleM: 7821, eleF: 25659, range: 'Karakoram', window: 'Jun - Aug', grade: 'Extreme (ED+)', desc: 'The Ultimate Technical Challenge', img: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cb8f?auto=format&fit=crop&q=80&w=800' },
  { id: 'rakaposhi', name: 'Rakaposhi', eleM: 7788, eleF: 25551, range: 'Karakoram', window: 'Jun - Aug', grade: 'Very Hard (TD)', desc: 'The Jewel of Hunza', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800' },
  { id: 'batura', name: 'Batura Sar', eleM: 7795, eleF: 25574, range: 'Karakoram', window: 'Jun - Aug', grade: 'Hard (D+)', desc: 'The Batura Wall (Gojal)', img: 'https://images.unsplash.com/photo-1465220151006-97c75f0a40d6?auto=format&fit=crop&q=80&w=800' },
  { id: 'spantik', name: 'Spantik (Golden Peak)', eleM: 7027, eleF: 23054, range: 'Karakoram', window: 'Jul - Aug', grade: 'Moderate (PD+)', desc: 'The ultimate training peak for first-time 8,000m climbers.', img: 'https://images.unsplash.com/photo-1513271168199-9069d2568fdf?auto=format&fit=crop&q=80&w=800' }
];

const peaksData = [
  { id: 1, name: "K2", height: 8611, range: "Karakoram", region: "Skardu", grade: "Extreme", mapX: 80, mapY: 30, img: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&q=80&w=800' },
  { id: 2, name: "Nanga Parbat", height: 8126, range: "Himalaya", region: "Diamer", grade: "Extreme", mapX: 30, mapY: 80, img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800' },
  { id: 3, name: "Gasherbrum I", height: 8080, range: "Karakoram", region: "Skardu", grade: "Hard", mapX: 85, mapY: 35, img: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=800' },
  { id: 4, name: "Broad Peak", height: 8051, range: "Karakoram", region: "Skardu", grade: "Hard", mapX: 82, mapY: 32, img: 'https://images.unsplash.com/photo-1483728150334-9256247345b5?auto=format&fit=crop&q=80&w=800' },
  { id: 5, name: "Gasherbrum II", height: 8035, range: "Karakoram", region: "Skardu", grade: "Moderate-Hard", mapX: 84, mapY: 36, img: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&q=80&w=800' },
  { id: 6, name: "Gasherbrum III", height: 7952, range: "Karakoram", region: "Skardu", grade: "Extreme", mapX: 83, mapY: 34, img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=800' },
  { id: 7, name: "Masherbrum", height: 7821, range: "Karakoram", region: "Skardu", grade: "Extreme", mapX: 75, mapY: 45, img: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cb8f?auto=format&fit=crop&q=80&w=800' },
  { id: 8, name: "Batura Sar", height: 7795, range: "Karakoram", region: "Hunza", grade: "Hard", mapX: 40, mapY: 20, img: 'https://images.unsplash.com/photo-1465220151006-97c75f0a40d6?auto=format&fit=crop&q=80&w=800' },
  { id: 9, name: "Rakaposhi", height: 7788, range: "Karakoram", region: "Hunza", grade: "Hard", mapX: 45, mapY: 40, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=800' },
  { id: 10, name: "Spantik", height: 7027, range: "Karakoram", region: "Nagar", grade: "Moderate", mapX: 60, mapY: 50, img: 'https://images.unsplash.com/photo-1513271168199-9069d2568fdf?auto=format&fit=crop&q=80&w=800' }
];

const generateDossierHTML = (peakName: string, height: number, range: string, grade: string, desc: string, window: string, img: string) => {
  const isK2 = peakName.includes("K2");
  const isNanga = peakName.includes("Nanga");
  const is8000 = height >= 8000;
  
  const historyDesc = isK2 
    ? "Known as 'The Savage Mountain', K2 is the ultimate test of high-altitude mountaineering. The route demands flawless technical execution, particularly traversing the infamous Bottleneck under the hanging serac at 8,200m."
    : isNanga
    ? "Nanga Parbat, 'The Killer Mountain', features the world's highest rock wall. The Kinshofer Route on the Diamir Face requires mastering steep blue ice and vertical rock bands before the grueling summit push."
    : is8000
    ? `A formidable 8,000m giant in the ${range}, requiring extreme endurance and technical precision. Known for its sustained steepness and unforgiving weather windows in the Karakoram/Himalayan system.`
    : `A premier 7,000m technical peak in the ${range}, serving as the ultimate proving ground for alpinists transitioning to 8,000m objectives. Features steep ice headwalls and complex glacier navigation.`;

  const duration = is8000 ? "60-65 Days" : "35-45 Days";
  
  const camps = is8000 
    ? "Camp 1 (6,000m), Camp 2 (6,700m), Camp 3 (7,300m), Camp 4 (7,900m)"
    : "Camp 1 (5,500m), Camp 2 (6,100m), Camp 3 (6,800m)";

  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Expedition Dossier - ${peakName}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');
        body { font-family: 'Inter', sans-serif; background-color: #0F172A; color: #F1F5F9; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .bg-pattern { background-image: radial-gradient(circle at 50% 50%, #38BDF8 1px, transparent 1px); background-size: 40px 40px; }
        .section-header { font-family: 'JetBrains Mono', monospace; color: #38BDF8; font-size: 1.25rem; font-weight: 700; text-transform: uppercase; border-bottom: 1px solid #1E293B; padding-bottom: 0.5rem; margin-bottom: 1.5rem; margin-top: 3rem; }
    </style>
</head>
<body class="p-4 md:p-8 relative min-h-screen">
    <div class="fixed inset-0 opacity-[0.03] bg-pattern pointer-events-none"></div>
    <div class="relative z-10 max-w-5xl mx-auto border-2 border-slate-800 rounded-xl p-8 md:p-12 bg-slate-900/90 shadow-2xl overflow-hidden backdrop-blur-md">
        
        <div class="flex items-center gap-4 mb-8 border-b border-slate-800 pb-8">
            <div class="h-16 w-16 bg-[#1E293B] border border-[#38BDF8]/30 rounded-xl flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
            </div>
            <div>
                <h1 class="text-3xl md:text-5xl font-black uppercase tracking-widest text-white leading-none mb-2">EXPEDITION DOSSIER</h1>
                <p class="text-[#38BDF8] font-mono text-sm uppercase tracking-[0.2em]">Confidential / High-Altitude Alpha / ${new Date().getFullYear()}</p>
            </div>
        </div>

        <div>
            <h2 class="text-5xl md:text-7xl font-black uppercase tracking-tight text-white mb-4 leading-none">${peakName}</h2>
            <p class="text-xl md:text-2xl text-slate-400 font-light border-l-4 border-[#38BDF8] pl-4 italic mb-10">${desc}</p>
        </div>

        <div class="w-full h-[400px] md:h-[500px] mb-12 rounded-2xl overflow-hidden border-2 border-slate-800 relative">
            <div class="absolute inset-0 bg-gradient-to-t from-[#0F172A] to-transparent z-10"></div>
            <img src="${img}" alt="${peakName}" class="w-full h-full object-cover" />
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div class="bg-[#1E293B] border border-slate-800 rounded-lg p-4">
                <span class="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">Elevation</span>
                <span class="text-2xl font-bold text-[#38BDF8]">${height}m</span>
            </div>
            <div class="bg-[#1E293B] border border-slate-800 rounded-lg p-4">
                <span class="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">Range</span>
                <span class="text-lg font-bold text-white">${range}</span>
            </div>
            <div class="bg-[#1E293B] border border-slate-800 rounded-lg p-4">
                <span class="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">Grade</span>
                <span class="text-lg font-bold text-white">${grade}</span>
            </div>
            <div class="bg-[#1E293B] border border-slate-800 rounded-lg p-4">
                <span class="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">Duration</span>
                <span class="text-lg font-bold text-white">${duration}</span>
            </div>
        </div>

        <h3 class="section-header">1. The Mountain Profile & Overview</h3>
        <ul class="space-y-3 text-slate-300 font-light leading-relaxed mb-8">
            <li><strong class="text-white">Location:</strong> ${range} Range, Gilgit-Baltistan Region, Pakistan.</li>
            <li><strong class="text-white">Historical Context:</strong> ${historyDesc}</li>
            <li><strong class="text-white">Optimal Climbing Window:</strong> ${window}. Weather patterns dictate a strict summit push protocol dependent on jet stream behavior.</li>
            <li><strong class="text-white">Total Expedition Time:</strong> Estimated ${duration} Islamabad-to-Islamabad.</li>
        </ul>

        <h3 class="section-header">2. Technical & Physical Prerequisites</h3>
        <ul class="space-y-3 text-slate-300 font-light leading-relaxed mb-8">
            <li><strong class="text-white">Technical Difficulty:</strong> ${grade}. Requires mastery of French technique, front-pointing on 50-60 degree blue ice, and rock scrambling in crampons.</li>
            <li><strong class="text-white">Required Experience:</strong> Must have previously climbed at least one ${is8000 ? '7,000m' : '6,000m'} peak and be fully proficient with jumar ascension and arm-wrap abseiling.</li>
            <li><strong class="text-white">Physical Fitness:</strong> Elite-level cardiovascular endurance required. VO2 max expectations are rigorous. Minimum training: 6 months of heavy-pack uphill endurance and anaerobic threshold conditioning.</li>
        </ul>

        <h3 class="section-header">3. Detailed Expedition Itinerary (Phase-by-Phase)</h3>
        <ul class="space-y-3 text-slate-300 font-light leading-relaxed mb-8">
            <li><strong class="text-[#38BDF8]">Phase 1: Arrival & Briefing</strong> - Arrival in Islamabad. Final gear checks. Ministry of Tourism/Alpine Club briefings. Domestic flight to Skardu or drive via Karakoram Highway.</li>
            <li><strong class="text-[#38BDF8]">Phase 2: The Trek to Base Camp</strong> - Acclimatization trek via the Baltoro Glacier or specific base camp approach. Establishing the rhythm of expedition life (7-10 days).</li>
            <li><strong class="text-[#38BDF8]">Phase 3: Acclimatization & Establishing Camps</strong> - Rotation cycles on the mountain. Establishing ${camps}. Tagging high points and sleeping low.</li>
            <li><strong class="text-[#38BDF8]">Phase 4: The Summit Push</strong> - Waiting for the precise weather window. A 4 to 6-day continuous push from Base Camp to Summit and return to safety.</li>
            <li><strong class="text-[#38BDF8]">Phase 5: Descent & Return</strong> - Clearing the mountain (Leave No Trace protocol). Trekking out to civilization and debriefing in Islamabad.</li>
        </ul>

        <h3 class="section-header">4. Logistics, Oxygen, & Sherpa/HAP Support</h3>
        <ul class="space-y-3 text-slate-300 font-light leading-relaxed mb-8">
            <li><strong class="text-white">Base Camp Infrastructure:</strong> Individual heated dome tents, communal heated dining tents with comprehensive hygiene protocols, 24/7 solar generator power arrays, and Starlink high-speed satellite communications.</li>
            <li><strong class="text-white">Support Ratio:</strong> Strict ${is8000 ? '1:1' : '1:2'} High-Altitude Porter (HAP) / Sherpa ratio to guarantee safety and load-carrying capacity above Base Camp.</li>
            <li><strong class="text-white">Supplemental Oxygen:</strong> ${is8000 ? 'Up to 5x 4-liter Poisk or Summit Oxygen bottles per client. Top-tier mask and regulator systems.' : 'Oxygen generally not utilized, but medical emergency O2 available at BC and advanced camps.'}</li>
            <li><strong class="text-white">Fixed Ropes:</strong> Extensive route fixing by our elite rope-fixing Sherpa team, utilizing specialized static line on all pitches over 40 degrees.</li>
        </ul>

        <h3 class="section-header">5. Comprehensive Gear & Equipment List</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div class="bg-[#1E293B]/50 p-6 rounded-lg border border-slate-800">
                <h4 class="font-bold text-white mb-3">Technical Climbing Gear</h4>
                <ul class="list-disc pl-5 text-sm space-y-1 text-slate-400">
                    <li>Ice axes (1 piolet, 1 technical tool)</li>
                    <li>Automatic crampons (e.g., Petzl Lynx/Dart)</li>
                    <li>Climbing harness (lightweight alpine)</li>
                    <li>Ascender (Jumar) with cowstails</li>
                    <li>Figure-8 descender & carabiners (4 locking)</li>
                    <li>Prusik cords</li>
                </ul>
            </div>
            <div class="bg-[#1E293B]/50 p-6 rounded-lg border border-slate-800">
                <h4 class="font-bold text-white mb-3">High-Altitude Apparel</h4>
                <ul class="list-disc pl-5 text-sm space-y-1 text-slate-400">
                    <li>8000m Down Suit (e.g., Mountain Hardwear Absolute Zero)</li>
                    <li>Merino wool base layers (top & bottom)</li>
                    <li>Gore-Tex Pro shell jacket & bib pants</li>
                    <li>Expedition mittens & technical ice climbing gloves</li>
                </ul>
            </div>
            <div class="bg-[#1E293B]/50 p-6 rounded-lg border border-slate-800">
                <h4 class="font-bold text-white mb-3">Footwear</h4>
                <ul class="list-disc pl-5 text-sm space-y-1 text-slate-400">
                    <li>${is8000 ? '8000m Triple Boots (e.g., La Sportiva Olympus Mons)' : '7000m Double Boots (e.g., La Sportiva G2 SM)'}</li>
                    <li>Trekking boots for Base Camp approach</li>
                    <li>Down booties for Base Camp comfort</li>
                </ul>
            </div>
            <div class="bg-[#1E293B]/50 p-6 rounded-lg border border-slate-800">
                <h4 class="font-bold text-white mb-3">Sleeping & Camp</h4>
                <ul class="list-disc pl-5 text-sm space-y-1 text-slate-400">
                    <li>Sleeping Bag rated to -40°C/-40°F</li>
                    <li>Inflatable insulated sleeping pad (R-value > 5)</li>
                    <li>Closed-cell foam pad</li>
                    <li>Nalgene bottles with insulating sleeves</li>
                </ul>
            </div>
        </div>

        <h3 class="section-header">6. Paperwork, Permits & Insurance Requirements</h3>
        <ul class="space-y-3 text-slate-300 font-light leading-relaxed mb-8">
            <li><strong class="text-white">Permits:</strong> Full facilitation of Government climbing permits, environmental royalties, and military zone clearances.</li>
            <li><strong class="text-white">Liaison Officer:</strong> Escort by official Alpine Club of Pakistan / Military Liaison Officer from Islamabad to Base Camp.</li>
            <li><strong class="text-red-400">Mandatory Insurance:</strong> Clients MUST provide proof of comprehensive mountaineering insurance explicitly covering "Helicopter Evacuation / Askari Aviation rescue bond up to 7,000m" and high-altitude medical repatriation.</li>
        </ul>

        <h3 class="section-header">7. Inclusions & Exclusions</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
                <h4 class="font-bold text-[#38BDF8] mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    What's Included
                </h4>
                <ul class="list-disc pl-5 text-sm space-y-1 text-slate-400">
                    <li>All Base Camp meals (expert expedition chef)</li>
                    <li>Premium hotel accommodation in Islamabad/Skardu</li>
                    <li>All domestic transport and 4x4 jeeps</li>
                    <li>Group climbing gear (ropes, tents, stoves)</li>
                    <li>Permit fees and Liaison Officer expenses</li>
                    <li>${is8000 ? 'Oxygen bottles, regulators, and masks' : 'High-altitude tents and cooking gas'}</li>
                </ul>
            </div>
            <div>
                <h4 class="font-bold text-red-400 mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                    What's Excluded
                </h4>
                <ul class="list-disc pl-5 text-sm space-y-1 text-slate-400">
                    <li>International flights to Islamabad</li>
                    <li>Personal technical climbing gear & clothing</li>
                    <li>Summit bonuses for HAPs/Sherpas ($1000-$1500)</li>
                    <li>Personal satellite phone usage & Starlink data caps</li>
                    <li>Emergency helicopter evacuation costs (Must be insured)</li>
                    <li>Pakistan Visa fees</li>
                </ul>
            </div>
        </div>

        <div class="mt-16 pt-8 border-t border-slate-800 text-center">
            <p class="text-xs font-mono text-[#38BDF8] uppercase tracking-[0.3em] font-bold">Karakoram Premier Expeditions</p>
            <p class="text-[10px] font-mono text-slate-500 mt-3 uppercase tracking-widest">Confidential Document &bull; Generated Dynamically &bull; Do Not Distribute</p>
        </div>

    </div>
</body>
</html>
`;
};

const handleDownload = (peak: any) => {
  const height = peak.eleM || peak.height;
  const desc = peak.desc || peak.region;
  const windowStr = peak.window || 'Jul - Aug';
  const imgStr = peak.img || 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&q=80&w=800';
  const htmlContent = generateDossierHTML(peak.name, height, peak.range, peak.grade, desc, windowStr, imgStr);
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Expedition_Dossier_${peak.name.replace(/\s+/g, '_')}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export default function MountaineeringSection({ language: propLanguage, onBook }: MountaineeringSectionProps = {}) {
  const { openBookingModal } = useBooking();
  const { language: contextLanguage } = useLanguage();
  const language = propLanguage || contextLanguage;
  const handleBook = onBook || openBookingModal;
  const isZh = language === 'zh';
  const [activePeak, setActivePeak] = useState<string | null>(null);
  const [activePeakData, setActivePeakData] = useState(peaksData[0]);

  const t = {
    heroTag: isZh ? "喀喇昆仑之冠" : "THE CROWN OF THE KARAKORAM",
    heroTitle: isZh ? "屹立于巨峰之巅：顶级喀喇昆仑与喜马拉雅远征" : "Stand on the Giants: Premier Karakoram & Himalayan Expeditions",
    heroSub: isZh 
      ? "我们以100%的安全记录、顶级高海拔向导 (HAPs) 以及交钥匙级别的大本营后勤保障，为您的巅峰之梦保驾护航。"
      : "Engineered for absolute safety. We provide industry-leading High Altitude Porters (HAPs) and turn-key Base Camp logistics with a 100% success-focused safety record.",
    directoryTitle: isZh ? "十大巅峰远征名录" : "THE \"TOP 10 PEAKS\" EXPEDITION DIRECTORY",
    catA: isZh ? "A类：8,000米级极高山巨峰" : "Category A: The 8,000m Giants",
    catB: isZh ? "B类：顶级7,000米级技术型与进阶山峰" : "Category B: The Premier 7,000m Technical Peaks & Stepping Stones",
    downloadLabel: isZh ? "下载探险档案" : "Download Expedition Dossier",
    elevation: isZh ? "海拔" : "Elevation",
    range: isZh ? "山脉" : "Range",
    window: isZh ? "攀登窗口期" : "Climbing Window",
    grade: isZh ? "技术等级" : "Technical Grade",
    mapTitle: isZh ? "山峰与海拔互动地图" : "PEAK & ELEVATION MAP",
    mapSub: isZh ? "点击下方节点点亮目标山峰，规划您的进阶之路。" : "Select a peak to light up its GPS pin and base camp route.",
    iceSchoolTitle: isZh ? "「垂直冰壁」攀冰学校与远征" : "THE \"VERTICAL ICE\" CLIMBING SCHOOL & EXPEDITIONS",
    iceF1Title: isZh ? "红其拉甫与阿塔巴德冰瀑布" : "The Khunjerab & Attabad Frozen Waterfalls",
    iceF1Desc: isZh ? "从初学者到高阶攀冰课程。在令人叹为观止的结冰峡谷中磨炼技术。" : "Beginner to Advanced Ice Climbing courses. Master the axes in breathtaking frozen gorges.",
    iceF2Title: isZh ? "斯卡杜冬季冰塔林特训" : "Skardu Winter Serac Training",
    iceF2Desc: isZh ? "专注冰裂缝救援与硬核垂直冰川技术，为攀登8000米级做最终技术准备。" : "Crevasse rescue and technical vertical ice craft, ensuring 8000m readiness.",
    iceGear: isZh ? "提供的高山装备" : "Included Technical Equipment",
    logisticsTitle: isZh ? "远征后勤与安全准则" : "EXPEDITION LOGISTICS & SAFETY PROTOCOL",
    logisticsItems: [
      {
        title: isZh ? "政府许可与特批" : "Government Permit Facilitation",
        desc: isZh ? "全程代办巴基斯坦高山俱乐部 (ACP) 登顶许可与军方禁区通行证。" : "Full liaison with the Alpine Club of Pakistan and military clearance zones."
      },
      {
        title: isZh ? "夏尔巴与巴尔蒂高海拔向导" : "High-Altitude Sherpa & Balti HAP Ratio",
        desc: isZh ? "提供 1:1 或 1:2 的高配比专业支持，保障冲顶体能与安全。" : "Strict 1:1 or 1:2 support ratios to guarantee summit push stamina and safety."
      },
      {
        title: isZh ? "大本营生态系统" : "Base Camp Life Infrastructure",
        desc: isZh ? "私人加热穹顶帐篷、Starlink 高速卫星网络、太阳能基站与高压氧舱 (Gamow bags)。" : "Personal heated dome tents, Starlink high-speed internet, solar generators, and hyperbaric Gamow bags."
      },
      {
        title: isZh ? "Askari 航空救援协作" : "Askari Aviation Heli-Rescue",
        desc: isZh ? "预先注册直升机紧急撤离备案，锁定生命安全底线。" : "Pre-registered helicopter evacuation clearance support for ultimate peace of mind."
      }
    ]
  };

  const PeakCard: React.FC<{ peak: typeof PEAKS_8000[0] }> = ({ peak }) => (
    <div 
      onMouseEnter={() => setActivePeak(peak.id)}
      onMouseLeave={() => setActivePeak(null)}
      className="bg-[#1E293B] border border-slate-800 rounded-xl transition-all hover:border-[#38BDF8] hover:shadow-[0_0_30px_-5px_rgba(56,189,248,0.3)] flex flex-col justify-between overflow-hidden group"
    >
      <div className="h-48 w-full relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] to-transparent z-10"></div>
        <img src={peak.img} alt={peak.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="p-6 pt-0 space-y-4 relative z-20">
        <div className="space-y-1">
          <div className="flex items-start justify-between">
            <h3 className="text-xl font-display font-bold text-white tracking-tight">{peak.name}</h3>
            <span className="px-2.5 py-1 text-[10px] font-mono font-bold bg-[#0F172A] text-[#38BDF8] border border-[#38BDF8]/20 rounded-md">
              {peak.eleM}m
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono italic">{peak.desc}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs font-mono">
          <div>
            <span className="block text-slate-500 mb-0.5">{t.elevation}</span>
            <span className="text-slate-200">{peak.eleM}m ({peak.eleF} ft)</span>
          </div>
          <div>
            <span className="block text-slate-500 mb-0.5">{t.range}</span>
            <span className="text-slate-200">{peak.range}</span>
          </div>
          <div>
            <span className="block text-slate-500 mb-0.5">{t.window}</span>
            <span className="text-slate-200">{peak.window}</span>
          </div>
          <div>
            <span className="block text-slate-500 mb-0.5">{t.grade}</span>
            <span className="text-[#38BDF8]">{peak.grade}</span>
          </div>
        </div>
      </div>

      <button 
        onClick={() => handleDownload(peak)}
        className="mt-6 w-full py-3 bg-slate-800/50 hover:bg-[#38BDF8] text-[#38BDF8] hover:text-[#0F172A] border border-[#38BDF8]/30 hover:border-[#38BDF8] rounded-lg text-xs font-mono font-bold uppercase transition-all flex items-center justify-center gap-2">
        <Download className="h-4 w-4" />
        {t.downloadLabel}
      </button>
    </div>
  );

  return (
    <div className="bg-[#0F172A] text-slate-200 min-h-screen selection:bg-[#38BDF8] selection:text-[#0F172A] font-sans pt-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative py-32 border-b border-slate-800/80 overflow-hidden">
        {/* Abstract topographic lines background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #38BDF8 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#1E293B] border border-[#38BDF8]/30 rounded-full text-[#38BDF8] font-mono text-[10px] tracking-[0.2em] uppercase font-bold mb-6">
              <Mountain className="h-3.5 w-3.5" />
              {t.heroTag}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black text-white tracking-tight uppercase max-w-5xl mx-auto leading-[1.1]">
              {t.heroTitle}
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed"
          >
            {t.heroSub}
          </motion.p>
        </div>
      </section>

      {/* 2. DIRECTORY SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-display font-black text-white tracking-widest uppercase">
            {t.directoryTitle}
          </h2>
          <div className="h-1 w-24 bg-[#38BDF8] mx-auto rounded-full" />
        </div>

        <div className="space-y-12">
          {/* Category A */}
          <div className="space-y-6">
            <h3 className="text-xl font-mono font-bold text-[#38BDF8] flex items-center gap-3 border-b border-slate-800 pb-4">
              <Crosshair className="h-5 w-5" />
              {t.catA}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PEAKS_8000.map(peak => <PeakCard key={peak.id} peak={peak} />)}
            </div>
          </div>

          {/* Category B */}
          <div className="space-y-6 pt-8">
            <h3 className="text-xl font-mono font-bold text-[#38BDF8] flex items-center gap-3 border-b border-slate-800 pb-4">
              <MapPin className="h-5 w-5" />
              {t.catB}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PEAKS_7000.map(peak => <PeakCard key={peak.id} peak={peak} />)}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PEAK & ELEVATION MAP (UI Wireframe Concept) */}
      <section className="py-24 bg-[#1E293B]/30 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl font-display font-black text-white tracking-widest uppercase">
              {t.mapTitle}
            </h2>
            <p className="text-sm text-slate-400 font-mono">{t.mapSub}</p>
          </div>

          <div className="space-y-8 bg-[#0F172A] border border-slate-800 rounded-2xl p-6 md:p-8 relative">
            {/* 1. Top Section: Peak Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {peaksData.map(peak => (
                <button
                  key={peak.id}
                  onClick={() => setActivePeakData(peak)}
                  className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-md transition-colors ${
                    activePeakData.id === peak.id 
                      ? 'bg-[#38BDF8] text-[#0F172A]' 
                      : 'bg-[#1E293B] text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {peak.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative min-h-[400px]">
              {/* 2. Middle Left: Map Box */}
              <div className="lg:col-span-8 relative overflow-hidden rounded-xl bg-slate-900/50 border border-slate-800 min-h-[400px]">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #38BDF8 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                
                {/* Simulated Region Map Background Label */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 text-slate-800 font-display font-black text-4xl md:text-6xl lg:text-7xl opacity-50 select-none text-center leading-none">
                  GILGIT<br />BALTISTAN
                </div>

                {peaksData.map(peak => {
                  const isActive = activePeakData.id === peak.id;
                  return (
                    <div 
                      key={peak.id}
                      onClick={() => setActivePeakData(peak)}
                      className={`absolute w-4 h-4 -ml-2 -mt-2 rounded-full cursor-pointer transition-all z-10 flex items-center justify-center ${
                        isActive 
                          ? 'bg-[#38BDF8] shadow-[0_0_15px_#38BDF8] scale-125 z-20' 
                          : 'bg-slate-600 hover:bg-slate-400'
                      }`}
                      style={{ left: `${peak.mapX}%`, top: `${peak.mapY}%` }}
                    >
                      {isActive && (
                        <div className="absolute -top-8 bg-[#1E293B] text-white text-[10px] font-mono px-2 py-1 rounded whitespace-nowrap border border-[#38BDF8]">
                          {peak.name}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* 3. Middle Right: Elevation Graph */}
              <div className="lg:col-span-4 bg-[#1E293B]/30 border border-slate-800 rounded-xl p-6 relative flex gap-6">
                
                {/* The Thermometer Bar */}
                <div className="relative w-8 bg-slate-900 rounded-full h-full overflow-hidden border border-slate-800">
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 bg-[#38BDF8]"
                    initial={{ height: 0 }}
                    animate={{ height: `${(activePeakData.height / 9000) * 100}%` }}
                    transition={{ type: "spring", stiffness: 50, damping: 15 }}
                  />
                  
                  {/* Death Zone Line */}
                  <div className="absolute left-0 right-0 border-t-2 border-red-500/80 border-dotted" style={{ bottom: `${(8000 / 9000) * 100}%` }} />
                  {/* Base Camp Line */}
                  <div className="absolute left-0 right-0 border-t-2 border-slate-400/80 border-dotted" style={{ bottom: `${(5000 / 9000) * 100}%` }} />
                </div>

                <div className="flex-1 flex flex-col justify-between py-2 text-xs font-mono text-slate-400 relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-10 text-right">9000m</span>
                  </div>
                  <div className="absolute flex items-center gap-2 text-red-400" style={{ bottom: `${(8000 / 9000) * 100}%`, transform: 'translateY(50%)' }}>
                    <span className="w-10 text-right">8000m</span>
                    <span className="text-[9px] uppercase">Death Zone</span>
                  </div>
                  <div className="absolute flex items-center gap-2 text-slate-400" style={{ bottom: `${(5000 / 9000) * 100}%`, transform: 'translateY(50%)' }}>
                    <span className="w-10 text-right">5000m</span>
                    <span className="text-[9px] uppercase">Base Camp</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-10 text-right">0m</span>
                  </div>
                </div>

                {/* Current Height Value */}
                <div className="absolute top-4 right-4 text-right z-20">
                  <div className="text-[#38BDF8] font-display font-black text-3xl">
                    {activePeakData.height}<span className="text-lg">m</span>
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    Elevation
                  </div>
                </div>

              </div>
            </div>

            {/* 4. Bottom Info Card */}
            <div className="bg-[#1E293B] border border-slate-700 rounded-xl overflow-hidden flex flex-col md:flex-row items-stretch">
              <div className="w-full md:w-48 h-48 md:h-auto shrink-0 relative">
                <img src={activePeakData.img} alt={activePeakData.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1E293B] hidden md:block"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] to-transparent md:hidden"></div>
              </div>
              <div className="p-6 flex-1 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                <div>
                  <h3 className="text-2xl font-display font-bold text-white tracking-tight">{activePeakData.name}</h3>
                  <p className="text-sm text-slate-400 font-mono italic">{activePeakData.range} Range, {activePeakData.region}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm font-mono text-slate-300">
                  <div className="bg-[#0F172A] px-4 py-2 rounded-lg border border-slate-800">
                    <span className="block text-[10px] text-slate-500 uppercase">Height</span>
                    <span className="text-[#38BDF8] font-bold">{activePeakData.height}m</span>
                  </div>
                  <div className="bg-[#0F172A] px-4 py-2 rounded-lg border border-slate-800">
                    <span className="block text-[10px] text-slate-500 uppercase">Grade</span>
                    <span className="text-[#38BDF8] font-bold">{activePeakData.grade}</span>
                  </div>
                  <button 
                    onClick={() => handleDownload(activePeakData)}
                    className="px-6 py-3 bg-[#38BDF8] text-[#0F172A] rounded-lg font-bold uppercase text-xs hover:bg-white transition-colors flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Dossier
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. VERTICAL ICE CLIMBING */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-[#38BDF8] font-mono text-[10px] tracking-[0.2em] uppercase font-bold">
                <Snowflake className="h-4 w-4" />
                Winter Expeditions
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight uppercase leading-[1.1]">
                {t.iceSchoolTitle}
              </h2>
            </div>

            <div className="space-y-6 border-l-2 border-[#38BDF8]/30 pl-6">
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <Anchor className="h-4 w-4 text-[#38BDF8]" />
                  {t.iceF1Title}
                </h4>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  {t.iceF1Desc}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <Wind className="h-4 w-4 text-[#38BDF8]" />
                  {t.iceF2Title}
                </h4>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  {t.iceF2Desc}
                </p>
              </div>
            </div>
          </div>

          {/* Gear Checklist Card */}
          <div className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-slate-700 rounded-2xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Snowflake className="h-40 w-40 text-white" />
            </div>
            
            <h3 className="text-xl font-mono font-bold text-white mb-6 flex items-center gap-3 relative z-10">
              <ShieldAlert className="h-5 w-5 text-[#38BDF8]" />
              {t.iceGear}
            </h3>
            
            <ul className="space-y-4 relative z-10">
              {['Petzl Nomic Ice Axes', 'Petzl Dart / Lynx Crampons', 'Fixed Static Ropes (10.5mm)', 'La Sportiva G2 SM (Rental options)', 'Black Diamond Ice Screws'].map((gear, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-300 font-mono">
                  <CheckCircle2 className="h-4 w-4 text-[#38BDF8]" />
                  {gear}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. LOGISTICS & SAFETY PROTOCOL */}
      <section className="py-24 bg-[#1E293B]/20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <ShieldAlert className="h-10 w-10 text-[#38BDF8] mx-auto" />
            <h2 className="text-3xl font-display font-black text-white tracking-widest uppercase">
              {t.logisticsTitle}
            </h2>
            <div className="h-1 w-24 bg-[#38BDF8] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.logisticsItems.map((item, index) => (
              <div key={index} className="bg-[#0F172A] border border-slate-800 p-8 rounded-xl hover:border-[#38BDF8]/50 transition-colors">
                <div className="h-12 w-12 rounded-lg bg-[#1E293B] border border-[#38BDF8]/20 flex items-center justify-center mb-6">
                  {index === 0 && <Info className="h-6 w-6 text-[#38BDF8]" />}
                  {index === 1 && <Navigation className="h-6 w-6 text-[#38BDF8]" />}
                  {index === 2 && <Tent className="h-6 w-6 text-[#38BDF8]" />}
                  {index === 3 && <AlertTriangle className="h-6 w-6 text-[#38BDF8]" />}
                </div>
                <h4 className="text-lg font-bold text-white mb-3 tracking-tight">{item.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button 
              onClick={() => handleBook('expedition-consult', 'Expedition Consultation')}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#38BDF8] text-[#0F172A] font-bold font-mono tracking-widest uppercase text-sm rounded-lg hover:bg-white transition-colors"
            >
              {isZh ? "预约远征咨询" : "Book Expedition Consultation"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
