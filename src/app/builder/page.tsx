import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import CustomTripBuilderView from '@/components/views/CustomTripBuilderView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/builder');
}

export default function BuilderPage() {
  return <CustomTripBuilderView />;
}
