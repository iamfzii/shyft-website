import './globals.css';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shyft UAE - Premium Moving Services in Dubai & Abu Dhabi',
  description: 'Meticulous movers for your peace of mind. Professional moving services in Dubai and Abu Dhabi. Fully insured, transparent pricing, dedicated coordinator.',
  keywords: 'premium movers dubai, professional movers abu dhabi, best moving company UAE, luxury moving services, expat movers UAE',
  authors: [{ name: 'Shyft UAE' }],
  openGraph: {
    title: 'Shyft UAE - Premium Moving Services',
    description: 'Meticulous movers for your peace of mind in Dubai & Abu Dhabi',
    url: 'https://shyftuae.com',
    siteName: 'Shyft UAE',
    locale: 'en_AE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shyft UAE - Premium Moving Services',
    description: 'Meticulous movers for your peace of mind in Dubai & Abu Dhabi',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code-here',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MovingCompany',
  name: 'Shyft UAE',
  description: 'Premium moving services in Dubai and Abu Dhabi',
  url: 'https://shyftuae.com',
  telephone: '+971-50-123-4567',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Business Bay',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 25.2048,
    longitude: 55.2708,
  },
  areaServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'],
  serviceType: 'Residential and Commercial Moving',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '157',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#3C4043" />
      </head>
      <body className={poppins.className}>
        {children}
      </body>
    </html>
  );
}