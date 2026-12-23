import type { Metadata } from 'next';
import ContactPage from '../../../../components/screens/ContactPage';
import { routeMetadata } from '../../../../lib/metadata';

export const metadata: Metadata = routeMetadata('contact', 'en');

export default function Page() {
  return <ContactPage locale="en" />;
}
