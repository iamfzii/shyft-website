'use client';

import { motion } from 'framer-motion';
import { FileText, Truck, Home, ArrowRight } from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    {
      id: 1,
      icon: <FileText className="w-12 h-12 text-warm-ochre" />,
      title: 'Request Quote',
      description: 'Fill out our simple form or call us. We\'ll provide a transparent, detailed quote within 2 hours.',
      details: ['Free in-home assessment', 'Detailed inventory', 'Transparent pricing', 'No hidden fees']
    },
    {
      id: 2,
      icon: <Truck className="w-12 h-12 text-warm-ochre" />,
      title: 'We Handle Everything',
      description: 'Our professional team takes care of packing, loading, transport, and delivery with meticulous care.',
      details: ['Professional packing', 'Secure loading', 'Insured transport', 'Real-time tracking']
    },
    {
      id: 3,
      icon: <Home className="w-12 h-12 text-warm-ochre" />,
      title: 'Settle in With a Smile',
      description: 'Arrive at your new home stress-free. We\'ll unpack and arrange everything exactly how you want it.',
      details: ['Careful unpacking', 'Furniture placement', 'Final walkthrough', '30-day support']
    },
  ];

  return (
    <section id="process" className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-architectural-grey mb-6">
            Your Moving Journey in{' '}
            <span className="text-warm-ochre">3 Simple Steps</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've streamlined the moving process to eliminate stress and uncertainty. 
            Here's how we make your relocation seamless.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } items-center gap-8 mb-16 last:mb-0`}
            >
              {/* Content Side */}
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-warm-ochre/10 rounded-full mb-6">
                  {step.icon}
                </div>
                <div className="flex items-center justify-center md:justify-start mb-4">
                  <span className="bg-warm-ochre text-architectural-grey w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4">
                    {step.id}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-architectural-grey">
                    {step.title}
                  </h3>
                </div>
                <p className="text-lg text-gray-600 mb-6 max-w-md mx-auto md:mx-0">
                  {step.description}
                </p>
                <ul className="space-y-2 text-architectural-grey">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center justify-center md:justify-start">
                      <div className="w-2 h-2 bg-warm-ochre rounded-full mr-3 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual Side */}
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  <div className="w-80 h-60 bg-gradient-to-br from-warm-ochre/20 to-architectural-grey/20 rounded-2xl flex items-center justify-center overflow-hidden">
                    <div className="text-6xl text-warm-ochre/50">
                      {step.icon}
                    </div>
                  </div>
                  {/* Connection Arrow (hidden on mobile) */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute -right-12 top-1/2 transform -translate-y-1/2">
                      <ArrowRight className="w-8 h-8 text-warm-ochre" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-16 border-t border-gray-200"
        >
          <h3 className="text-2xl font-bold text-architectural-grey mb-4">
            Ready to Start Your Stress-Free Move?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trusted us with their most important belongings.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('quote-form');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary text-lg"
          >
            Get Your Free Quote Today
          </button>
        </motion.div>
      </div>
    </section>
  );
}