import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import MapView from '@/components/views/MapView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/map');
}

export default function MapPage() {
  return <MapView />;
}
