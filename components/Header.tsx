'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { Button } from './ui/button';

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSticky
            ? 'bg-linen-white/95 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Logo size="md" />
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('process')}
                className="text-architectural-grey hover:text-warm-ochre font-medium transition-colors duration-200"
              >
                Our Process
              </button>
              <button
                onClick={() => scrollToSection('why-shyft')}
                className="text-architectural-grey hover:text-warm-ochre font-medium transition-colors duration-200"
              >
                Why Shyft
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-architectural-grey hover:text-warm-ochre font-medium transition-colors duration-200"
              >
                Reviews
              </button>
            </nav>

            {/* Contact Info & CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="tel:+971501234567"
                className="flex items-center space-x-2 text-architectural-grey hover:text-warm-ochre transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">+971 50 123 4567</span>
              </a>
              <Button
                onClick={() => scrollToSection('quote-form')}
                className="btn-primary"
              >
                Get Quote
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-architectural-grey hover:text-warm-ochre transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={`md:hidden bg-linen-white border-t border-gray-200 ${
            isMobileMenuOpen ? 'block' : 'hidden'
          }`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isMobileMenuOpen ? 1 : 0, 
            height: isMobileMenuOpen ? 'auto' : 0 
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-6 space-y-4">
            <button
              onClick={() => scrollToSection('process')}
              className="block w-full text-left py-2 text-architectural-grey hover:text-warm-ochre font-medium transition-colors duration-200"
            >
              Our Process
            </button>
            <button
              onClick={() => scrollToSection('why-shyft')}
              className="block w-full text-left py-2 text-architectural-grey hover:text-warm-ochre font-medium transition-colors duration-200"
            >
              Why Shyft
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="block w-full text-left py-2 text-architectural-grey hover:text-warm-ochre font-medium transition-colors duration-200"
            >
              Reviews
            </button>
            <div className="pt-4 border-t border-gray-200">
              <a
                href="tel:+971501234567"
                className="flex items-center space-x-2 text-architectural-grey hover:text-warm-ochre transition-colors duration-200 mb-4"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">+971 50 123 4567</span>
              </a>
              <Button
                onClick={() => scrollToSection('quote-form')}
                className="btn-primary w-full"
              >
                Get Free Quote
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.header>

      {/* Spacer to prevent content overlap */}
      <div className="h-20" />
    </>
  );
}