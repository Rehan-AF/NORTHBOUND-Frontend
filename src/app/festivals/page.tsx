import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import FestivalsView from '@/components/views/FestivalsView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/festivals');
}

export default function FestivalsPage() {
  return <FestivalsView />;
}
