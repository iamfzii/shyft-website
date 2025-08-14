'use client';

import { motion } from 'framer-motion';
import { Star, Users, Award, MapPin } from 'lucide-react';

export default function TrustBar() {
  const stats = [
    {
      icon: <Star className="w-6 h-6 text-warm-ochre" />,
      value: '4.9/5',
      label: 'Customer Rating',
    },
    {
      icon: <Users className="w-6 h-6 text-warm-ochre" />,
      value: '2,500+',
      label: 'Happy Families',
    },
    {
      icon: <Award className="w-6 h-6 text-warm-ochre" />,
      value: '5+',
      label: 'Years Experience',
    },
    {
      icon: <MapPin className="w-6 h-6 text-warm-ochre" />,
      value: '7',
      label: 'Emirates Served',
    },
  ];

  const testimonials = [
    {
      text: "Absolutely fantastic service! They made our move from Dubai Marina to Business Bay seamless.",
      author: "Sarah Johnson",
      location: "Dubai Marina"
    },
    {
      text: "Professional, punctual, and careful with our belongings. Highly recommended!",
      author: "Ahmed Al-Rashid",
      location: "Abu Dhabi"
    },
    {
      text: "Best moving experience we've had. The team was incredibly efficient and friendly.",
      author: "Maria Rodriguez",
      location: "JBR Dubai"
    }
  ];

  return (
    <section className="bg-linen-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-4">
        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className="flex justify-center mb-3">
                {stat.icon}
              </div>
              <div className="text-2xl md:text-3xl font-bold text-architectural-grey mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonial Snippets */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h3 className="text-2xl font-semibold text-center text-architectural-grey mb-8">
            What Our Clients Say
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-warm-ochre text-warm-ochre" />
                  ))}
                </div>
                <p className="text-architectural-grey mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div className="text-sm">
                  <div className="font-semibold text-architectural-grey">
                    {testimonial.author}
                  </div>
                  <div className="text-gray-500">
                    {testimonial.location}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-8 mt-12 pt-8 border-t border-gray-100"
        >
          <div className="text-gray-500 text-sm font-medium">Trusted by:</div>
          {['Dubai Municipality', 'RERA Approved', 'Fully Licensed', 'Insurance Certified'].map((badge, index) => (
            <div key={index} className="text-sm font-medium text-architectural-grey bg-gray-50 px-4 py-2 rounded-full">
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}