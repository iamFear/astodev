import type { Metadata } from 'next';
import AboutPage from '../../../components/screens/AboutPage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('about', 'es');

export default function Page() {
  return <AboutPage locale="es" />;
}
