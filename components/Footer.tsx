'use client';

import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Instagram, 
  Linkedin,
  Star
} from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const serviceAreas = [
    'Dubai Marina', 'Business Bay', 'Downtown Dubai', 'JBR',
    'Dubai Hills', 'Abu Dhabi', 'Sharjah', 'Ajman'
  ];

  const services = [
    'Residential Moving', 'Office Relocation', 'Packing Services',
    'Storage Solutions', 'International Moving', 'Furniture Assembly'
  ];

  return (
    <footer className="bg-architectural-grey text-linen-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Logo size="lg" className="mb-6" />
            <p className="text-linen-white/80 mb-6 leading-relaxed">
              Meticulous movers for your peace of mind. We provide premium moving 
              services across the UAE with transparent pricing and complete insurance coverage.
            </p>
            
            {/* Rating Display */}
            <div className="flex items-center space-x-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-warm-ochre text-warm-ochre" />
                ))}
              </div>
              <span className="text-sm text-linen-white/80">4.9/5 from 157+ reviews</span>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/shyftuae"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-linen-white/10 rounded-full flex items-center justify-center hover:bg-warm-ochre hover:text-architectural-grey transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/shyftuae"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-linen-white/10 rounded-full flex items-center justify-center hover:bg-warm-ochre hover:text-architectural-grey transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/company/shyftuae"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-linen-white/10 rounded-full flex items-center justify-center hover:bg-warm-ochre hover:text-architectural-grey transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-warm-ochre">Contact Us</h3>
            <div className="space-y-4">
              <a
                href="tel:+971501234567"
                className="flex items-center space-x-3 text-linen-white/80 hover:text-warm-ochre transition-colors duration-200 group"
              >
                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                <div>
                  <div className="font-medium">+971 50 123 4567</div>
                  <div className="text-xs text-linen-white/60">24/7 Emergency Line</div>
                </div>
              </a>
              
              <a
                href="mailto:hello@shyftuae.com"
                className="flex items-center space-x-3 text-linen-white/80 hover:text-warm-ochre transition-colors duration-200 group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                <div>
                  <div className="font-medium">hello@shyftuae.com</div>
                  <div className="text-xs text-linen-white/60">Quick Response Guaranteed</div>
                </div>
              </a>
              
              <div className="flex items-start space-x-3 text-linen-white/80">
                <MapPin className="w-5 h-5 mt-1" />
                <div>
                  <div className="font-medium">Business Bay, Dubai</div>
                  <div className="text-xs text-linen-white/60">
                    Serving all 7 Emirates
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 text-linen-white/80">
                <Clock className="w-5 h-5" />
                <div>
                  <div className="font-medium">24/7 Available</div>
                  <div className="text-xs text-linen-white/60">
                    Emergency & weekend service
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-warm-ochre">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <button className="text-linen-white/80 hover:text-warm-ochre transition-colors duration-200 text-left">
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Service Areas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6 text-warm-ochre">Service Areas</h3>
            <ul className="space-y-2">
              {serviceAreas.map((area, index) => (
                <li key={index}>
                  <button className="text-linen-white/80 hover:text-warm-ochre transition-colors duration-200 text-left">
                    {area}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-linen-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-linen-white/60 text-sm">
                © {currentYear} Shyft UAE. All rights reserved.
              </p>
              <p className="text-linen-white/40 text-xs mt-1">
                Licensed & Insured • RERA Approved • Dubai Municipality Certified
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
              <button className="text-linen-white/60 hover:text-warm-ochre transition-colors duration-200">
                Privacy Policy
              </button>
              <button className="text-linen-white/60 hover:text-warm-ochre transition-colors duration-200">
                Terms of Service
              </button>
              <button className="text-linen-white/60 hover:text-warm-ochre transition-colors duration-200">
                Insurance Info
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Data for Local Business */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MovingCompany',
            name: 'Shyft UAE',
            image: 'https://shyftuae.com/logo.png',
            '@id': 'https://shyftuae.com',
            url: 'https://shyftuae.com',
            telephone: '+971501234567',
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
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday'
              ],
              opens: '00:00',
              closes: '23:59',
            },
            sameAs: [
              'https://facebook.com/shyftuae',
              'https://instagram.com/shyftuae',
              'https://linkedin.com/company/shyftuae',
            ],
          }),
        }}
      />
    </footer>
  );
}