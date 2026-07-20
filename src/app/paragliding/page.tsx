import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import ParaglidingView from '@/components/views/ParaglidingView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/paragliding');
}

export default function ParaglidingPage() {
  return <ParaglidingView />;
}
