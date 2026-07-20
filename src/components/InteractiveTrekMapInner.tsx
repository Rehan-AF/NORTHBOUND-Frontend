'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Download, Mountain, Map as MapIcon, Calendar, Activity, ChevronDown } from 'lucide-react';

export type PointType = 'start' | 'campsite' | 'viewpoint' | 'pass' | 'summit';

export interface TrekWaypoint {
  name: string;
  type: PointType;
  coords: [number, number]; // [Latitude, Longitude]
  elevationMeters: number;
  description: string;
}

export interface ElevationPoint {
  distanceKm: number;
  elevationMeters: number;
  coords: [number, number];
}

export interface TrekMapProfile {
  id: string;
  name: string;
  region: 'Skardu / Baltistan' | 'Hunza / Nagar' | 'Diamer';
  totalDistanceKm: number;
  maxElevationM: number;
  estDays: number;
  difficulty: 'Moderate' | 'Challenging' | 'Extreme Expedition';
  routePolyline: [number, number][]; 
  waypoints: TrekWaypoint[];
  altitudeProfile: ElevationPoint[];
}

// Generate some mock points along the route to populate the polyline and altitude profile
const generateK2Data = (): { route: [number, number][], profile: ElevationPoint[] } => {
  const points: { coords: [number, number], dist: number, elev: number }[] = [
    { coords: [35.6833, 75.8167], dist: 0, elev: 3040 }, // Askole
    { coords: [35.7167, 75.9167], dist: 12, elev: 3180 }, // Jhola
    { coords: [35.7333, 76.0833], dist: 28, elev: 3380 }, // Paiju
    { coords: [35.7500, 76.2500], dist: 45, elev: 4130 }, // Urdukas
    { coords: [35.7333, 76.5167], dist: 65, elev: 4600 }, // Concordia
    { coords: [35.8167, 76.5167], dist: 75, elev: 5150 }, // K2 Base Camp
  ];

  const route: [number, number][] = [];
  const profile: ElevationPoint[] = [];
  
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const segments = 10;
    
    for (let j = 0; j < segments; j++) {
      const t = j / segments;
      const lat = p1.coords[0] + (p2.coords[0] - p1.coords[0]) * t;
      const lng = p1.coords[1] + (p2.coords[1] - p1.coords[1]) * t;
      // Add some random noise for realism
      const noiseLat = (Math.random() - 0.5) * 0.005;
      const noiseLng = (Math.random() - 0.5) * 0.005;
      
      const coord: [number, number] = [lat + noiseLat, lng + noiseLng];
      route.push(coord);
      
      const dist = p1.dist + (p2.dist - p1.dist) * t;
      const elev = p1.elev + (p2.elev - p1.elev) * t + (Math.random() * 50 - 25);
      
      profile.push({ distanceKm: dist, elevationMeters: elev, coords: coord });
    }
  }
  // push the last point
  route.push(points[points.length - 1].coords);
  profile.push({ distanceKm: points[points.length - 1].dist, elevationMeters: points[points.length - 1].elev, coords: points[points.length - 1].coords });
  
  return { route, profile };
};

const generateRakaposhiData = (): { route: [number, number][], profile: ElevationPoint[] } => {
  const points: { coords: [number, number], dist: number, elev: number }[] = [
    { coords: [36.2583, 74.5333], dist: 0, elev: 2000 }, // Minapin
    { coords: [36.2417, 74.5500], dist: 4, elev: 2800 }, // Hapakun
    { coords: [36.2167, 74.5667], dist: 8, elev: 3500 }, // Tagafari
  ];

  const route: [number, number][] = [];
  const profile: ElevationPoint[] = [];
  
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const segments = 20;
    
    for (let j = 0; j < segments; j++) {
      const t = j / segments;
      const lat = p1.coords[0] + (p2.coords[0] - p1.coords[0]) * t;
      const lng = p1.coords[1] + (p2.coords[1] - p1.coords[1]) * t;
      
      const coord: [number, number] = [lat, lng];
      route.push(coord);
      
      const dist = p1.dist + (p2.dist - p1.dist) * t;
      const elev = p1.elev + (p2.elev - p1.elev) * t + (Math.random() * 20 - 10);
      
      profile.push({ distanceKm: dist, elevationMeters: elev, coords: coord });
    }
  }
  route.push(points[points.length - 1].coords);
  profile.push({ distanceKm: points[points.length - 1].dist, elevationMeters: points[points.length - 1].elev, coords: points[points.length - 1].coords });
  
  return { route, profile };
}

const k2Data = generateK2Data();
const rakaposhiData = generateRakaposhiData();

const MOCK_TRACKS: TrekMapProfile[] = [
  {
    id: 'k2_base_camp',
    name: 'K2 Base Camp Expedition',
    region: 'Skardu / Baltistan',
    totalDistanceKm: 75,
    maxElevationM: 5150,
    estDays: 14,
    difficulty: 'Extreme Expedition',
    routePolyline: k2Data.route,
    waypoints: [
      { name: 'Askole', type: 'start', coords: [35.6833, 75.8167], elevationMeters: 3040, description: 'The last settlement and starting point of the expedition.' },
      { name: 'Jhola', type: 'campsite', coords: [35.7167, 75.9167], elevationMeters: 3180, description: 'First camp after crossing the Braldu River.' },
      { name: 'Paiju', type: 'campsite', coords: [35.7333, 76.0833], elevationMeters: 3380, description: 'Final camp before stepping onto the Baltoro Glacier. Tree line ends here.' },
      { name: 'Urdukas', type: 'campsite', coords: [35.7500, 76.2500], elevationMeters: 4130, description: 'Historic camp with stunning views of the Trango Towers.' },
      { name: 'Concordia', type: 'viewpoint', coords: [35.7333, 76.5167], elevationMeters: 4600, description: 'The Throne Room of the Mountain Gods. Convergence of Baltoro and Godwin-Austen glaciers.' },
      { name: 'K2 Base Camp', type: 'summit', coords: [35.8167, 76.5167], elevationMeters: 5150, description: 'The foot of the savage mountain.' }
    ],
    altitudeProfile: k2Data.profile
  },
  {
    id: 'rakaposhi_bc',
    name: 'Rakaposhi Base Camp Trek',
    region: 'Hunza / Nagar',
    totalDistanceKm: 8,
    maxElevationM: 3500,
    estDays: 2,
    difficulty: 'Moderate',
    routePolyline: rakaposhiData.route,
    waypoints: [
      { name: 'Minapin Village', type: 'start', coords: [36.2583, 74.5333], elevationMeters: 2000, description: 'Picturesque village in Nagar Valley, known for cherry orchards.' },
      { name: 'Hapakun Meadows', type: 'campsite', coords: [36.2417, 74.5500], elevationMeters: 2800, description: 'Lush green alpine meadows perfect for first night camping.' },
      { name: 'Tagafari (Rakaposhi BC)', type: 'viewpoint', coords: [36.2167, 74.5667], elevationMeters: 3500, description: 'Stunning viewpoint at the edge of the Minapin Glacier facing Rakaposhi.' }
    ],
    altitudeProfile: rakaposhiData.profile
  }
];

const getIconForType = (type: PointType) => {
  switch (type) {
    case 'start': return '🏁';
    case 'campsite': return '⛺';
    case 'viewpoint': return '👁️';
    case 'pass': return '🏔️';
    case 'summit': return '🏔️';
    default: return '📍';
  }
};

const createCustomIcon = (type: PointType) => {
  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: `<div style="background-color:#0f172a; border: 2px solid #334155; border-radius: 9999px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; font-size: 14px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); transform: translate(-50%, -50%);">${getIconForType(type)}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

const createActiveHikerIcon = () => {
  return L.divIcon({
    className: 'active-hiker-icon',
    html: `<div style="position: relative; display: flex; align-items: center; justify-content: center; width: 24px; height: 24px;"><div style="position: absolute; width: 100%; height: 100%; background-color: #facc15; border-radius: 9999px; animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite; opacity: 0.75;"></div><div style="position: relative; width: 12px; height: 12px; background-color: #eab308; border-radius: 9999px; border: 2px solid #0f172a;"></div></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

function MapViewUpdater({ route, activeIndex }: { route: [number, number][], activeIndex: number | null }) {
  const map = useMap();
  
  useEffect(() => {
    if (route && route.length > 0) {
      const bounds = L.latLngBounds(route);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [route, map]);

  return null;
}

export default function InteractiveTrekMapInner() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState<string>('k2_base_camp');
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  
  const activeTrack = useMemo(() => MOCK_TRACKS.find(t => t.id === activeTrackId) || MOCK_TRACKS[0], [activeTrackId]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = rect.width;
    
    // Calculate percentage across the width
    const percentage = Math.max(0, Math.min(1, x / width));
    
    // Find closest index
    const index = Math.floor(percentage * (activeTrack.altitudeProfile.length - 1));
    setHoverIndex(index);
  };

  const handleMouseLeave = () => {
    setHoverIndex(null);
  };

  // SVG Chart Dimensions
  const svgWidth = 800; // ViewBox width
  const svgHeight = 200; // ViewBox height
  const maxElev = Math.max(5500, activeTrack.maxElevationM + 500);
  const minElev = 1500;
  const elevRange = maxElev - minElev;
  const maxDist = activeTrack.totalDistanceKm;

  const points = activeTrack.altitudeProfile;
  
  const getX = (dist: number) => (dist / maxDist) * svgWidth;
  const getY = (elev: number) => svgHeight - ((elev - minElev) / elevRange) * svgHeight;

  let pathData = `M 0,${svgHeight}`;
  if (points.length > 0) {
    pathData += ` L ${getX(points[0].distanceKm)},${getY(points[0].elevationMeters)}`;
    for (let i = 1; i < points.length; i++) {
      pathData += ` L ${getX(points[i].distanceKm)},${getY(points[i].elevationMeters)}`;
    }
    pathData += ` L ${svgWidth},${svgHeight} Z`;
  }

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans p-4 sm:p-8 relative">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* TOP PANEL */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex-1 w-full">
            <h2 className="text-3xl font-display font-black text-white mb-2 flex items-center gap-3">
              Interactive Expedition Map
            </h2>
            <p className="text-slate-400 font-medium">Select a trail to explore its route, elevation profile, and waypoints.</p>
            
            <div className="mt-4 relative max-w-sm">
              <select 
                value={activeTrackId}
                onChange={(e) => setActiveTrackId(e.target.value)}
                className="w-full appearance-none bg-slate-800 border border-slate-700 text-white py-3 px-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-bold transition-all"
              >
                {MOCK_TRACKS.map(t => (
                  <option key={t.id} value={t.id}>{t.name} ({t.region})</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 w-full lg:w-auto">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 min-w-[140px]">
              <div className="text-cyan-400 mb-1"><MapIcon className="w-5 h-5" /></div>
              <div className="text-2xl font-black text-white">{activeTrack.totalDistanceKm} <span className="text-sm font-normal text-slate-400">km</span></div>
              <div className="text-xs uppercase tracking-wider text-slate-500 font-bold">Total Dist</div>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 min-w-[140px]">
              <div className="text-blue-400 mb-1"><Mountain className="w-5 h-5" /></div>
              <div className="text-2xl font-black text-white">{activeTrack.maxElevationM} <span className="text-sm font-normal text-slate-400">m</span></div>
              <div className="text-xs uppercase tracking-wider text-slate-500 font-bold">Max Elev</div>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 min-w-[140px]">
              <div className="text-emerald-400 mb-1"><Calendar className="w-5 h-5" /></div>
              <div className="text-2xl font-black text-white">{activeTrack.estDays} <span className="text-sm font-normal text-slate-400">Days</span></div>
              <div className="text-xs uppercase tracking-wider text-slate-500 font-bold">Duration</div>
            </div>
          </div>
        </div>

        {/* MAP CONTAINER */}
        <div className="relative h-[500px] w-full rounded-t-2xl z-10 border border-slate-800 overflow-hidden shadow-2xl">
          <MapContainer 
            center={activeTrack.routePolyline[0] || [35.6833, 75.8167]} 
            zoom={10} 
            scrollWheelZoom={false}
            className="h-full w-full bg-slate-900 z-10"
          >
            <TileLayer
              attribution='&copy; <a href="https://opentopomap.org">OpenTopoMap</a> contributors'
              url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
            />
            
            <Polyline 
              positions={activeTrack.routePolyline} 
              pathOptions={{ 
                color: '#22d3ee', // Cyan-400 for glacier blue glowing effect
                weight: 5,
                opacity: 0.8,
                lineCap: 'round',
                lineJoin: 'round'
              }} 
            />

            {/* Glowing effect line underneath */}
            <Polyline 
              positions={activeTrack.routePolyline} 
              pathOptions={{ 
                color: '#0891b2', // Cyan-600
                weight: 12,
                opacity: 0.3,
                lineCap: 'round',
                lineJoin: 'round'
              }} 
            />

            {activeTrack.waypoints.map((wp, idx) => (
              <Marker 
                key={idx} 
                position={wp.coords}
                icon={createCustomIcon(wp.type)}
              >
                <Popup className="custom-popup">
                  <div className="p-1 max-w-[200px] text-slate-900">
                    <h3 className="font-bold text-slate-900 mb-1">{wp.name}</h3>
                    <div className="text-xs text-slate-500 mb-2 font-mono">{wp.elevationMeters}m Elevation</div>
                    <p className="text-sm text-slate-700">{wp.description}</p>
                  </div>
                </Popup>
              </Marker>
            ))}

            {hoverIndex !== null && points[hoverIndex] && (
              <Marker 
                position={points[hoverIndex].coords} 
                icon={createActiveHikerIcon()}
                zIndexOffset={1000}
              />
            )}

            <MapViewUpdater route={activeTrack.routePolyline} activeIndex={hoverIndex} />
          </MapContainer>
        </div>

        {/* ELEVATION PROFILE */}
        <div className="bg-slate-900 p-6 rounded-b-2xl border border-t-0 border-slate-800 shadow-xl mt-0 -translate-y-2 relative z-20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              Altitude Profile
            </h3>
            {hoverIndex !== null && points[hoverIndex] && (
              <div className="text-sm font-mono text-cyan-400 bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-900/50">
                {points[hoverIndex].distanceKm.toFixed(1)} km / {Math.round(points[hoverIndex].elevationMeters)} m
              </div>
            )}
          </div>
          
          <div className="relative w-full h-32 sm:h-48 cursor-crosshair">
            <svg 
              width="100%" 
              height="100%" 
              viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
              preserveAspectRatio="none"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="overflow-visible"
            >
              {/* Grid Lines */}
              {[2000, 3000, 4000, 5000].map(elev => {
                const y = getY(elev);
                if (y < 0 || y > svgHeight) return null;
                return (
                  <g key={elev}>
                    <line 
                      x1="0" y1={y} x2={svgWidth} y2={y} 
                      stroke={elev === 5000 ? "#ef4444" : "#334155"} 
                      strokeWidth={elev === 5000 ? "2" : "1"}
                      strokeDasharray={elev === 5000 ? "6,4" : "none"}
                    />
                    <text 
                      x="5" y={y - 5} 
                      fill={elev === 5000 ? "#ef4444" : "#64748b"} 
                      fontSize="12" 
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {elev}m {elev === 5000 ? '(Extreme Altitude Zone)' : ''}
                    </text>
                  </g>
                );
              })}

              {/* Area Gradient */}
              <defs>
                <linearGradient id="elevGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0891b2" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#0891b2" stopOpacity="0.05"/>
                </linearGradient>
              </defs>

              {/* Elevation Area */}
              <path 
                d={pathData} 
                fill="url(#elevGradient)"
                className="transition-all duration-300 pointer-events-none"
              />
              
              {/* Elevation Line */}
              <path 
                d={pathData.replace(`M 0,${svgHeight} `, '').replace(` L ${svgWidth},${svgHeight} Z`, '')} 
                fill="none"
                stroke="#22d3ee"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none"
              />

              {/* Interactive Hover Guide */}
              {hoverIndex !== null && points[hoverIndex] && (
                <g className="pointer-events-none">
                  <line 
                    x1={getX(points[hoverIndex].distanceKm)} 
                    y1={0} 
                    x2={getX(points[hoverIndex].distanceKm)} 
                    y2={svgHeight} 
                    stroke="#fbbf24" 
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                  />
                  <circle 
                    cx={getX(points[hoverIndex].distanceKm)} 
                    cy={getY(points[hoverIndex].elevationMeters)} 
                    r="5" 
                    fill="#fbbf24" 
                    stroke="#0f172a" 
                    strokeWidth="2"
                  />
                </g>
              )}
            </svg>
            
            {/* X-axis labels (Distance) */}
            <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-xs font-mono text-slate-500 pointer-events-none">
              <span>0km</span>
              <span>{Math.round(activeTrack.totalDistanceKm / 2)}km</span>
              <span>{activeTrack.totalDistanceKm}km</span>
            </div>
          </div>
        </div>

        {/* FOOTER CTA */}
        <div className="mt-8 bg-gradient-to-r from-blue-900 to-cyan-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-blue-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-2xl font-black text-white mb-2">Ready to step foot on this trail?</h3>
            <p className="text-blue-200">Download verified GPX data or request a certified mountain guide.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button className="bg-slate-900/50 hover:bg-slate-900 text-white border border-slate-700 hover:border-cyan-500 font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 whitespace-nowrap">
              <Download className="w-5 h-5 text-cyan-400" />
              Download GPX
            </button>
            <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black py-3 px-6 rounded-xl transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] whitespace-nowrap">
              Request a Guide
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
