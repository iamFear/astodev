import type { Metadata } from 'next';
import PricingPage from '../../../components/screens/PricingPage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('pricing', 'es');

export default function Page() {
  return <PricingPage locale="es" />;
}
