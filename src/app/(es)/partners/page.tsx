import type { Metadata } from 'next';
import PartnersPage from '../../../components/screens/PartnersPage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('partners', 'es');

export default function Page() {
  return <PartnersPage locale="es" />;
}
