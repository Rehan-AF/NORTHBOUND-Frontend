import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import ItinerariesView from '@/components/views/ItinerariesView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/itineraries');
}

export default function ItinerariesPage() {
  return <ItinerariesView />;
}
