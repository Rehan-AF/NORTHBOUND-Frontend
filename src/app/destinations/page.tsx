import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import DestinationsView from '@/components/views/DestinationsView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/destinations');
}

export default function DestinationsPage() {
  return <DestinationsView />;
}
