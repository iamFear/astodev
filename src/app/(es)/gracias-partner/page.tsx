import type { Metadata } from 'next';
import ThanksPartnerPage from '../../../components/screens/ThanksPartnerPage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('thanksPartner', 'es');

export default function Page() {
  return <ThanksPartnerPage locale="es" />;
}
