import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import GpxView from '@/components/views/GpxView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/gpx');
}

export default function GpxPage() {
  return <GpxView />;
}
