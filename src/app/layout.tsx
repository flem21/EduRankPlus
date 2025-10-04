import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EduRank+ API',
  description: 'API for the EduRank+ Chrome Extension',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
