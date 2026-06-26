import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LiveStock - Real-Time Stock Dashboard',
  description: 'Production-grade real-time stock market dashboard with live streaming, charts, and interactive widgets.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
