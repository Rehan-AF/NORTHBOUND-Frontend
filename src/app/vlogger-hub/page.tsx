import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import VloggerHubView from '@/components/views/VloggerHubView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/vlogger-hub');
}

export default function VloggerHubPage() {
  return <VloggerHubView />;
}
