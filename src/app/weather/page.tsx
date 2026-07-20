import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import WeatherView from '@/components/views/WeatherView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/weather');
}

export default function WeatherPage() {
  return <WeatherView />;
}
