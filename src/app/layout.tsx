import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EduRank+ API',
  description: 'API for the EduRank+ Chrome Extension',
  icons: {
    icon: {
      url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='hsl(221.2 83.2% 53.3%)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 2a10 10 0 0 0-4.3 19.38l-1.42-1.42a8 8 0 1 1 11.41-11.41l1.42-1.42A10 10 0 0 0 12 2Z'/><path d='M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z'/><path d='m14 6-4 4'/><path d='m14 10-4 4'/><path d='M9 13v-1'/></svg>",
      type: 'image/svg+xml',
    },
  },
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
