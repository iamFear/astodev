import type { Metadata } from 'next';
import HomePage from '../../components/screens/HomePage';
import { routeMetadata } from '../../lib/metadata';

export const metadata: Metadata = routeMetadata('home', 'es');

export default function Page() {
  return <HomePage locale="es" />;
}
