import type { Metadata } from 'next';
import ThanksPage from '../../../components/screens/ThanksPage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('thanks', 'es');

export default function Page() {
  return <ThanksPage locale="es" />;
}
