'use client';

import React from 'react';
import InteractiveTrekMap from '@/components/InteractiveTrekMap';
import Interactive360Preview from '@/components/Interactive360Preview';

export default function MapView() {
  return (
    <div className="space-y-16 py-12 bg-slate-50 min-h-screen">
      <InteractiveTrekMap />
      <Interactive360Preview />
    </div>
  );
}
