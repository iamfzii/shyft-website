'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import TrustBar from '@/components/TrustBar';
import ProcessSection from '@/components/ProcessSection';
import WhyShyftSection from '@/components/WhyShyftSection';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import QuoteForm from '@/components/QuoteForm';
import Footer from '@/components/Footer';

const HeroSection = dynamic(() => import('@/components/HeroSection'), { ssr: false });

export default function Home() {
  return (
    <main className="min-h-screen bg-linen-white">
      <Header />
      <HeroSection />
      <TrustBar />
      <ProcessSection />
      <WhyShyftSection />
      <TestimonialsCarousel />
      <QuoteForm />
      <Footer />
    </main>
  );
}