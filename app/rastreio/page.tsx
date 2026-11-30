import type { Metadata } from 'next';
import { TrackingDemo } from '@/components/rastreio/TrackingDemo';

export const metadata: Metadata = {
  title: 'Rastreio de pedido (demonstração)',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <TrackingDemo />;
}
