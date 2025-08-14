'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const scrollToQuote = () => {
    const element = document.getElementById('quote-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/5025666/pexels-photo-5025666.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop')`
          }}
        />
        <div className="absolute inset-0 bg-hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center items-center space-x-6 mb-8 text-linen-white/90"
          >
            <div className="flex items-center space-x-1">
              <Star className="w-5 h-5 fill-warm-ochre text-warm-ochre" />
              <Star className="w-5 h-5 fill-warm-ochre text-warm-ochre" />
              <Star className="w-5 h-5 fill-warm-ochre text-warm-ochre" />
              <Star className="w-5 h-5 fill-warm-ochre text-warm-ochre" />
              <Star className="w-5 h-5 fill-warm-ochre text-warm-ochre" />
              <span className="ml-2 font-medium">4.9/5 from 157+ reviews</span>
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-linen-white mb-6 leading-tight">
            Meticulous Movers for Your{' '}
            <span className="text-warm-ochre">Peace of Mind</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-xl md:text-2xl text-linen-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience seamless relocations across Dubai and Abu Dhabi with our dedicated coordinators, 
            transparent pricing, and complete insurance coverage.
          </p>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            <div className="flex items-center space-x-2 bg-linen-white/10 backdrop-blur-md px-4 py-2 rounded-full text-linen-white">
              <Shield className="w-5 h-5 text-warm-ochre" />
              <span>Fully Insured</span>
            </div>
            <div className="flex items-center space-x-2 bg-linen-white/10 backdrop-blur-md px-4 py-2 rounded-full text-linen-white">
              <Clock className="w-5 h-5 text-warm-ochre" />
              <span>On-Time Guarantee</span>
            </div>
            <div className="flex items-center space-x-2 bg-linen-white/10 backdrop-blur-md px-4 py-2 rounded-full text-linen-white">
              <Star className="w-5 h-5 text-warm-ochre" />
              <span>Premium Service</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              onClick={scrollToQuote}
              className="btn-primary text-lg px-10 py-6 group"
            >
              Get My Free Quote
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <a
              href="tel:+971501234567"
              className="btn-secondary text-lg px-10 py-6 border-linen-white text-linen-white hover:bg-linen-white hover:text-architectural-grey"
            >
              Call Now: +971 50 123 4567
            </a>
          </motion.div>

          {/* Trust Statement */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-linen-white/70 mt-8 text-sm"
          >
            No hidden fees • Free consultation • 24/7 support
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-linen-white/60"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center"
        >
          <span className="text-sm mb-2">Scroll to explore</span>
          <div className="w-px h-8 bg-linen-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}