import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import MountaineeringView from '@/components/views/MountaineeringView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/mountaineering');
}

export default function MountaineeringPage() {
  return <MountaineeringView />;
}
