'use client';

import React from 'react';
import VehiclesSection from '@/components/VehiclesSection';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function VehiclesView() {
  const { language } = useLanguage();
  return <VehiclesSection language={language} />;
}
