import type { ReactNode } from 'react';
import SiteDocument, { documentMetadata, documentViewport } from '../../../components/SiteDocument';

export const metadata = documentMetadata;
export const viewport = documentViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
