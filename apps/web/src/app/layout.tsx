import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Muhammad Zeeshan Yousaf | Software Engineer — WordPress, PHP, React Native & Shopify',
  description:
    'Experienced Software Engineer with 4+ years of expertise building commercial WordPress software products, modular OOP PHP plugins, Gutenberg blocks, Headless WordPress + React Native mobile apps, and Shopify Liquid storefronts—accelerated by AI-powered engineering workflows.',
  keywords: [
    'Muhammad Zeeshan Yousaf',
    'Software Engineer',
    'WordPress Engineer',
    'Full-Stack Developer',
    'Commercial WordPress Products',
    'PHP 8',
    'React Native',
    'Headless WordPress',
    'WordPress REST API',
    'Gutenberg',
    'WooCommerce',
    'Shopify Liquid',
    'AI-Powered Development',
    'Lahore Pakistan',
  ],
  authors: [{ name: 'Muhammad Zeeshan Yousaf' }],
  creator: 'Muhammad Zeeshan Yousaf',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="minimal" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#08090b" />
      </head>
      <body className="bg-bg text-fg antialiased selection:bg-accent selection:text-bg">
        {children}
      </body>
    </html>
  );
}
