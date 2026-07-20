import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import BlogDetailView from '@/components/views/BlogDetailView';

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const formattedTitle = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return getRouteMetadata(`/blog/${slug}`, {
    title: `${formattedTitle} | Northbound Tours Blog`,
    description: `Read expert field notes, gear reviews, and high-altitude advice on ${formattedTitle} directly from Karakoram basecamps.`
  });
}

export default async function BlogDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  return <BlogDetailView slug={slug} />;
}
