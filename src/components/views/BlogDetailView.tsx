'use client';

import React from 'react';
import BlogSection from '@/components/BlogSection';
import BlogVRPreviews from '@/components/BlogVRPreviews';

export default function BlogDetailView({ slug }: { slug: string }) {
  return (
    <div className="space-y-16 pb-16">
      <BlogSection initialPostId={slug} />
      <BlogVRPreviews />
    </div>
  );
}
