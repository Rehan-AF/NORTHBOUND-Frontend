import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import { TOURS_DATA } from '@/data/toursData';
import TourDetailView from '@/components/views/TourDetailView';

export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params;
  const tour = TOURS_DATA.find(t => t.id === id);

  return getRouteMetadata(`/tours/${id}`, {
    title: tour ? `${tour.title} | Northbound Tours` : `Expedition Details | Northbound Tours`,
    description: tour ? tour.shortDescription : `Comprehensive high-altitude Karakoram expedition itinerary, map, and pricing details.`
  });
}

export default async function TourDetailPage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  return <TourDetailView tourId={id} />;
}
