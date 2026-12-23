import type { Metadata } from 'next';
import PricingPage from '../../../../components/screens/PricingPage';
import { routeMetadata } from '../../../../lib/metadata';

export const metadata: Metadata = routeMetadata('pricing', 'en');

export default function Page() {
  return <PricingPage locale="en" />;
}
