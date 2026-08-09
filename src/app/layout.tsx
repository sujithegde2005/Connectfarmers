import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ConnectFarmer - Direct Farm to Doorstep Agricultural Marketplace',
  description: 'Buy 100% organic honey, single-origin spices, ancient millets, A2 ghee, and fresh produce directly from verified Indian local farmers.',
  keywords: ['connectfarmer', 'organic food', 'direct from farmers', 'indian agriculture', 'coorg spices', 'ragi', 'a2 ghee', 'honey'],
  openGraph: {
    title: 'ConnectFarmer - Direct Farm to Doorstep Marketplace',
    description: 'Empowering Indian farmers and bringing fresh, chemical-free farm produce directly to consumers.',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://connectfarmer.com',
    siteName: 'ConnectFarmer',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'ConnectFarmer Indian Farmer',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-[#faf7f2] text-farm-950 font-sans antialiased selection:bg-harvest-400 selection:text-farm-950">
        {children}
      </body>
    </html>
  );
}
