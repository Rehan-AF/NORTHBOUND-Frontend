'use client';

import React, { useState, useRef, useEffect } from 'react';

export type MediaFormat = 'panorama' | 'reel';

export interface TravelMediaAsset {
  id: string;
  location: string;
  altitude: string;
  format: MediaFormat;
  thumbnailUrl: string;
  panoUrl?: string;
  videoEmbedUrl?: string;
  description: string;
}

const DESTINATIONS: TravelMediaAsset[] = [
  {
    id: 'deosai',
    location: 'Deosai National Park',
    altitude: '4,114m',
    format: 'panorama',
    thumbnailUrl: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&q=80&w=500',
    panoUrl: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&q=80&w=2500',
    videoEmbedUrl: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-mountain-valley-in-autumn-29367-large.mp4',
    description: 'Focus on 4x4 expedition jeeps traversing cross-country rivers across the wild plateau green fields.',
  },
  {
    id: 'fairy-meadows',
    location: 'Fairy Meadows & Nanga Parbat',
    altitude: '3,300m',
    format: 'panorama',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&q=80&w=500',
    panoUrl: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&q=80&w=2500',
    videoEmbedUrl: 'https://assets.mixkit.co/videos/preview/mixkit-beautiful-aerial-view-of-a-mountain-in-the-distance-30794-large.mp4',
    description: 'Focus on morning golden hour reflections highlighting alpine cabins and active campfire smoke.',
  },
  {
    id: 'concordia',
    location: 'K2 Base Camp & Concordia',
    altitude: '4,600m',
    format: 'panorama',
    thumbnailUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=500',
    panoUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2500',
    videoEmbedUrl: 'https://assets.mixkit.co/videos/preview/mixkit-winter-fashion-cold-season-398-large.mp4',
    description: 'A sweeping panoramic reel tracking the massive sheer granite walls over the Baltoro Glacier.',
  },
  {
    id: 'attabad',
    location: 'Hunza Valley & Attabad Lake',
    altitude: '2,559m',
    format: 'panorama',
    thumbnailUrl: 'https://images.unsplash.com/photo-1627896157734-4bcbfdfc71b1?auto=format&fit=crop&q=80&w=500',
    panoUrl: 'https://images.unsplash.com/photo-1627896157734-4bcbfdfc71b1?auto=format&fit=crop&q=80&w=2500',
    videoEmbedUrl: 'https://assets.mixkit.co/videos/preview/mixkit-mountain-and-forest-landscape-24086-large.mp4',
    description: 'An aerial drone perspective tracking boats slicing across intense turquoise water canyons.',
  }
];

// SVGs
const CameraSVG = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>);
const VideoSVG = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2" ry="2"/></svg>);
const MapPinSVG = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>);
const ChevronLeftSVG = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>);
const ChevronRightSVG = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>);
const RotateCcwSVG = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>);
const PlaySVG = () => (<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>);
const PauseSVG = () => (<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>);
const VolumeUpSVG = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>);
const VolumeMuteSVG = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>);
const MaximizeSVG = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>);

export default function Interactive360Preview() {
  const [activeAsset, setActiveAsset] = useState<TravelMediaAsset>(DESTINATIONS[0]);
  const [mediaFormat, setMediaFormat] = useState<MediaFormat>('panorama');
  const [panPosition, setPanPosition] = useState(50); 
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // Reset states when changing asset or format
    setPanPosition(50);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [activeAsset, mediaFormat]);

  if (!isMounted) return null;

  const handlePan = (direction: 'left' | 'right') => {
    if (direction === 'left') {
      setPanPosition(prev => Math.max(0, prev - 20));
    } else {
      setPanPosition(prev => Math.min(100, prev + 20));
    }
  };

  const handleReset = () => {
    setPanPosition(50);
  };

  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="w-full bg-slate-950/90 backdrop-blur-xl border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl my-12 relative z-30">
      {/* HEADER BAR */}
      <div className="flex flex-col lg:flex-row items-center justify-between p-6 md:px-8 border-b border-slate-800/80 gap-6">
        <div className="text-center lg:text-left">
          <h2 className="text-2xl font-display font-black text-white flex items-center justify-center lg:justify-start gap-3">
            Destination Preview & Media
          </h2>
          <p className="text-slate-400 text-sm mt-1">Explore visual previews of active weather windows</p>
        </div>
        
        <div className="flex items-center p-1 bg-slate-900 rounded-full border border-slate-700/50 shadow-inner">
          <button 
            onClick={() => setMediaFormat('panorama')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${mediaFormat === 'panorama' ? 'bg-cyan-600 text-white shadow-lg scale-100' : 'text-slate-400 hover:text-white scale-95 hover:scale-100'}`}
          >
            <CameraSVG />
            360° Panoramas
          </button>
          <button 
            onClick={() => setMediaFormat('reel')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${mediaFormat === 'reel' ? 'bg-cyan-600 text-white shadow-lg scale-100' : 'text-slate-400 hover:text-white scale-95 hover:scale-100'}`}
          >
            <VideoSVG />
            Real Travel Reels
          </button>
        </div>
      </div>

      {/* VIEWER WINDOW */}
      <div className="relative w-full bg-slate-950 overflow-hidden min-h-[400px]">
        {mediaFormat === 'panorama' ? (
            <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px]">
                <div 
                  className="absolute top-0 bottom-0 min-w-[200vw] h-full transition-transform duration-700 ease-out"
                  style={{
                    backgroundImage: `url(${activeAsset.panoUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transform: `translateX(-${panPosition}%)`
                  }}
                />
                {/* OVERLAY: LOCATION PILL */}
                <div className="absolute top-6 left-6 z-20">
                  <div className="bg-slate-900/80 backdrop-blur-md border border-slate-700 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-xl">
                    <MapPinSVG />
                    <span className="font-bold text-sm">{activeAsset.location}</span>
                    <span className="text-slate-500 mx-1">•</span>
                    <span className="text-cyan-400 font-mono text-sm">{activeAsset.altitude}</span>
                  </div>
                </div>

                {/* OVERLAY: PAN CONTROLS */}
                <div className="absolute inset-x-0 bottom-8 z-20 flex justify-center gap-4">
                  <button 
                    onClick={() => handlePan('left')}
                    disabled={panPosition <= 0}
                    className="w-14 h-14 bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white rounded-full flex items-center justify-center hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg hover:scale-105 active:scale-95"
                  >
                    <ChevronLeftSVG />
                  </button>
                  <button 
                    onClick={handleReset}
                    className="px-6 h-14 bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white rounded-full flex items-center justify-center gap-2 hover:bg-slate-800 font-bold text-sm transition-all shadow-lg hover:scale-105 active:scale-95"
                  >
                    <RotateCcwSVG />
                    Reset View
                  </button>
                  <button 
                    onClick={() => handlePan('right')}
                    disabled={panPosition >= 100}
                    className="w-14 h-14 bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white rounded-full flex items-center justify-center hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg hover:scale-105 active:scale-95"
                  >
                    <ChevronRightSVG />
                  </button>
                </div>
            </div>
        ) : (
            <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 to-slate-950 p-6 md:p-12 lg:h-[700px]">
                {/* Reel Video Player */}
                <div className="relative w-full max-w-[320px] sm:max-w-[360px] aspect-[9/16] bg-black rounded-[2rem] overflow-hidden border-4 border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex-shrink-0 group cursor-pointer" onClick={toggleVideoPlayback}>
                    <video 
                        ref={videoRef}
                        src={activeAsset.videoEmbedUrl}
                        className="w-full h-full object-cover"
                        loop
                        playsInline
                        muted={isMuted}
                        crossOrigin="anonymous"
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                    />
                    
                    {/* Play/Pause Large Overlay */}
                    {!isPlaying && (
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition-all">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white shadow-2xl">
                                <PlaySVG />
                            </div>
                        </div>
                    )}

                    {/* Controls Footer */}
                    <div className={`absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-between transition-opacity duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
                        <div className="flex gap-3">
                            <button onClick={toggleMute} className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/80 border border-white/10 transition-colors">
                                {isMuted ? <VolumeMuteSVG /> : <VolumeUpSVG />}
                            </button>
                        </div>
                        <button onClick={toggleFullscreen} className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/80 border border-white/10 transition-colors">
                            <MaximizeSVG />
                        </button>
                    </div>
                </div>

                {/* Reel Info */}
                <div className="max-w-md text-center lg:text-left flex flex-col justify-center">
                    <div className="inline-flex items-center justify-center lg:justify-start gap-2 mb-4 bg-cyan-900/30 border border-cyan-800/50 px-3 py-1.5 rounded-full self-center lg:self-start">
                        <MapPinSVG />
                        <span className="text-cyan-400 font-mono text-sm uppercase tracking-widest">{activeAsset.altitude}</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-display font-black text-white mb-4 leading-tight">{activeAsset.location}</h3>
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed">{activeAsset.description}</p>
                    
                    <button className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 px-6 rounded-xl transition-all w-full flex justify-center items-center gap-2 shadow-lg hover:shadow-cyan-500/25">
                        Inquire About This Route
                        <ChevronRightSVG />
                    </button>
                </div>
            </div>
        )}
      </div>

      {/* DESTINATION SELECTOR ROW */}
      <div className="p-6 md:p-8 bg-slate-900/50 border-t border-slate-800/80">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Select Destination Matrix</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              onClick={() => setActiveAsset(dest)}
              className={`text-left relative rounded-2xl overflow-hidden group border-2 transition-all duration-300 ${
                activeAsset.id === dest.id 
                    ? 'border-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.15)] scale-105 z-10' 
                    : 'border-slate-800/80 hover:border-slate-600 scale-100 opacity-70 hover:opacity-100'
              }`}
            >
              <div className="h-28 w-full relative">
                <img src={dest.thumbnailUrl} alt={dest.location} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className={`absolute inset-0 transition-opacity duration-300 ${activeAsset.id === dest.id ? 'bg-gradient-to-t from-cyan-950/90 to-transparent' : 'bg-slate-950/70 group-hover:bg-slate-950/40'}`} />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-slate-950 to-transparent">
                <h4 className="text-white font-bold text-sm leading-snug">{dest.location}</h4>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
