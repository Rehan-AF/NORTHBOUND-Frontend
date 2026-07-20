import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import VisaView from '@/components/views/VisaView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/visa');
}

export default function VisaPage() {
  return <VisaView />;
}
