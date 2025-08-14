'use client';

import { motion } from 'framer-motion';
import { 
  DollarSign, 
  Shield, 
  UserCheck, 
  Clock, 
  Award, 
  Headphones,
  CheckCircle
} from 'lucide-react';

export default function WhyShyftSection() {
  const features = [
    {
      icon: <DollarSign className="w-8 h-8 text-warm-ochre" />,
      title: 'Transparent Pricing',
      description: 'No surprise fees or hidden charges. What we quote is what you pay, guaranteed.',
      benefits: ['Fixed pricing upfront', 'No hidden fees', 'Detailed cost breakdown', 'Price match guarantee']
    },
    {
      icon: <Shield className="w-8 h-8 text-warm-ochre" />,
      title: 'Fully Insured',
      description: 'Complete coverage for your belongings with comprehensive insurance protection.',
      benefits: ['Full replacement coverage', 'Damage protection', 'Theft insurance', 'Peace of mind guarantee']
    },
    {
      icon: <UserCheck className="w-8 h-8 text-warm-ochre" />,
      title: 'Dedicated Coordinator',
      description: 'Your personal moving coordinator guides you through every step of the process.',
      benefits: ['Single point of contact', 'Regular updates', 'Personal assistance', '24/7 availability']
    },
    {
      icon: <Clock className="w-8 h-8 text-warm-ochre" />,
      title: 'On-Time Guarantee',
      description: 'We respect your schedule and guarantee timely delivery of your belongings.',
      benefits: ['Punctual service', 'Schedule adherence', 'Time slots available', 'Delay compensation']
    },
    {
      icon: <Award className="w-8 h-8 text-warm-ochre" />,
      title: 'Premium Quality',
      description: 'Professional-grade packing materials and expert handling techniques.',
      benefits: ['High-quality materials', 'Expert techniques', 'Damage prevention', 'Quality assurance']
    },
    {
      icon: <Headphones className="w-8 h-8 text-warm-ochre" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for any questions or concerns.',
      benefits: ['Always available', 'Quick response', 'Multi-language support', 'Emergency assistance']
    },
  ];

  return (
    <section id="why-shyft" className="section-padding bg-linen-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-architectural-grey mb-6">
            Why Choose{' '}
            <span className="text-warm-ochre">Shyft UAE</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've built our reputation on delivering exceptional moving experiences 
            that exceed expectations. Here's what sets us apart.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-architectural-grey mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {feature.description}
              </p>
              <ul className="space-y-2">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center text-sm text-architectural-grey">
                    <CheckCircle className="w-4 h-4 text-warm-ochre mr-2 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-architectural-grey rounded-2xl p-8 md:p-12 text-linen-white"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">
              Trusted by UAE's Leading Families & Businesses
            </h3>
            <p className="text-linen-white/80 text-lg max-w-2xl mx-auto">
              Our commitment to excellence has earned us the trust of thousands 
              of families and businesses across the Emirates.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-warm-ochre mb-2">99.8%</div>
              <div className="text-linen-white/80">On-time delivery</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-warm-ochre mb-2">0</div>
              <div className="text-linen-white/80">Damage claims</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-warm-ochre mb-2">4.9</div>
              <div className="text-linen-white/80">Average rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-warm-ochre mb-2">2500+</div>
              <div className="text-linen-white/80">Happy customers</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}