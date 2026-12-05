import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Genç Turizmciler | Turizmin Yeni Nesli',
  description: 'Turizm dünyasından güncel haberler, analizler ve yeni nesil bakış açısı.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
import type { Metadata } from 'next';
import './globals.css';
import './navigation.css';

export const metadata: Metadata = {
  title: 'Genç Turizmciler | Turizmin Yeni Nesli',
  description: 'Turizm dünyasından güncel haberler, analizler ve yeni nesil bakış açısı.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
