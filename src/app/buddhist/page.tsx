import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import BuddhistView from '@/components/views/BuddhistView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/buddhist');
}

export default function BuddhistPage() {
  return <BuddhistView />;
}
