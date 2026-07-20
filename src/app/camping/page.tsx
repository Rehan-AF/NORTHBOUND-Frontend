import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import CampingView from '@/components/views/CampingView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/camping');
}

export default function CampingPage() {
  return <CampingView />;
}
