import { Metadata } from 'next';
import { getRouteMetadata } from '@/lib/metadataService';
import ContactView from '@/components/views/ContactView';

export async function generateMetadata(): Promise<Metadata> {
  return getRouteMetadata('/contact');
}

export default function ContactPage() {
  return <ContactView />;
}
