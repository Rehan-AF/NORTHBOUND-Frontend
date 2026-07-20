import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import WomenOnlyView from '@/components/views/WomenOnlyView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/women');
}

export default function WomenPage() {
  return <WomenOnlyView />;
}
