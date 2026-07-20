import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import TrekkingView from '@/components/views/TrekkingView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/trekking');
}

export default function TrekkingPage() {
  return <TrekkingView />;
}
