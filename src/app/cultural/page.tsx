import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import CulturalView from '@/components/views/CulturalView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/cultural');
}

export default function CulturalPage() {
  return <CulturalView />;
}
