import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import HomeView from '@/components/views/HomeView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/');
}

export default function HomePage() {
  return <HomeView />;
}
