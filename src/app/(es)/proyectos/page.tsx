import type { Metadata } from 'next';
import WorkPage from '../../../components/screens/WorkPage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('work', 'es');

export default function Page() {
  return <WorkPage locale="es" />;
}
