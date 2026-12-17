import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BlindSpot AI | Find. Fix. Fortify.',
  description: 'A demo workspace for identifying and verifying security risks in AI workflows.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
