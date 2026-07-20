import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import ExploreAdventuresView from '@/components/views/ExploreAdventuresView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/explore-adventures');
}

export default function ExploreAdventuresPage() {
  return <ExploreAdventuresView />;
}
