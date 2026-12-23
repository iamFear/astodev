import type { Metadata } from 'next';
import HomePage from '../../../components/screens/HomePage';
import { routeMetadata } from '../../../lib/metadata';

export const metadata: Metadata = routeMetadata('home', 'en');

export default function Page() {
  return <HomePage locale="en" />;
}
