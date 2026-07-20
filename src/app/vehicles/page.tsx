import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import VehiclesView from '@/components/views/VehiclesView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/vehicles');
}

export default function VehiclesPage() {
  return <VehiclesView />;
}
