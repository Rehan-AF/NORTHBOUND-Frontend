'use client';

import React from 'react';
import BlogSection from '@/components/BlogSection';
import BlogVRPreviews from '@/components/BlogVRPreviews';

export default function BlogView() {
  return (
    <div className="space-y-16 pb-16">
      <BlogSection />
      <BlogVRPreviews />
    </div>
  );
}
