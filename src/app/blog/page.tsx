import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import BlogView from '@/components/views/BlogView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/blog');
}

export default function BlogPage() {
  return <BlogView />;
}
