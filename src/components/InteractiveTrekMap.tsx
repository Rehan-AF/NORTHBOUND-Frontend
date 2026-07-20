'use client';

import dynamic from 'next/dynamic';
import React from 'react';

const InteractiveTrekMapInner = dynamic(() => import('./InteractiveTrekMapInner'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-slate-950 rounded-3xl flex items-center justify-center border border-white/10 p-8">
      <div className="text-center space-y-4">
        <div className="h-12 w-12 border-4 border-brand-apricot border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p className="text-slate-300 font-mono text-sm tracking-wider uppercase">Loading 3D Karakoram Interactive Map & GPS Data...</p>
      </div>
    </div>
  ),
});

export default function InteractiveTrekMap() {
  return <InteractiveTrekMapInner />;
}
