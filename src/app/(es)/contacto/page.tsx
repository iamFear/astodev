import type { Metadata } from 'next';
import ContactPage from '../../../components/screens/ContactPage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('contact', 'es');

export default function Page() {
  return <ContactPage locale="es" />;
}
