import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import SkiingView from '@/components/views/SkiingView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/skiing');
}

export default function SkiingPage() {
  return <SkiingView />;
}
