import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import HoneymoonView from '@/components/views/HoneymoonView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/honeymoon');
}

export default function HoneymoonPage() {
  return <HoneymoonView />;
}
