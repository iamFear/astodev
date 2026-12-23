import type { Metadata } from 'next';
import ServicesPage from '../../../components/screens/ServicesPage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('services', 'es');

export default function Page() {
  return <ServicesPage locale="es" />;
}
