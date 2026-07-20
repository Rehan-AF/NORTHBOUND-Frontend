import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import RaftingView from '@/components/views/RaftingView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/rafting');
}

export default function RaftingPage() {
  return <RaftingView />;
}
