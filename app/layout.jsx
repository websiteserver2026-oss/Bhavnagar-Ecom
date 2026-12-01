import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/lib/CartContext';
import ScrollRestoration from '@/components/ScrollRestoration';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: "Blush & Brilliance — Fine Lab-Grown Diamond Jewelry",
  description: "Everyday luxury lab-grown diamond jewelry crafted for modern moments. Free insured US shipping & 30-day returns.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <ScrollRestoration />
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
