'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  CheckCircle,
  Clock,
  Star
} from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  movingFrom: z.string().min(2, 'Please specify your current location'),
  movingTo: z.string().min(2, 'Please specify your destination'),
  moveDate: z.string().min(1, 'Please select your preferred move date'),
  homeSize: z.string().min(1, 'Please select your home size'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function QuoteForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Form submitted:', data);
    setIsSubmitted(true);
    setIsSubmitting(false);
    reset();
  };

  if (isSubmitted) {
    return (
      <section id="quote-form" className="section-padding bg-architectural-grey text-linen-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="w-20 h-20 bg-warm-ochre rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12 text-architectural-grey" />
            </div>
            <h2 className="text-4xl font-bold mb-6">Thank You!</h2>
            <p className="text-xl mb-8 text-linen-white/90">
              We've received your quote request and will contact you within 2 hours 
              with a detailed, transparent quote.
            </p>
            <div className="bg-linen-white/10 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-4">What happens next?</h3>
              <div className="space-y-3 text-left">
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-warm-ochre flex-shrink-0" />
                  <span>We'll call you within 2 hours</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-warm-ochre flex-shrink-0" />
                  <span>Schedule a free in-home assessment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-warm-ochre flex-shrink-0" />
                  <span>Receive your detailed quote</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsSubmitted(false)}
              className="btn-primary"
            >
              Submit Another Request
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="quote-form" className="section-padding bg-architectural-grey text-linen-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get Your Free{' '}
            <span className="text-warm-ochre">Quote Now</span>
          </h2>
          <p className="text-xl text-linen-white/90 max-w-3xl mx-auto">
            Join thousands of satisfied customers. Get your personalized, 
            transparent quote in just 2 hours - no hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <User className="inline w-4 h-4 mr-2" />
                      Full Name
                    </label>
                    <input
                      {...register('name')}
                      type="text"
                      className="w-full px-4 py-3 bg-linen-white/10 border border-linen-white/20 rounded-lg text-linen-white placeholder-linen-white/60 focus:outline-none focus:border-warm-ochre focus:ring-2 focus:ring-warm-ochre/20 transition-all duration-200"
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Phone className="inline w-4 h-4 mr-2" />
                      Phone Number
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      className="w-full px-4 py-3 bg-linen-white/10 border border-linen-white/20 rounded-lg text-linen-white placeholder-linen-white/60 focus:outline-none focus:border-warm-ochre focus:ring-2 focus:ring-warm-ochre/20 transition-all duration-200"
                      placeholder="+971 50 123 4567"
                    />
                    {errors.phone && (
                      <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    <Mail className="inline w-4 h-4 mr-2" />
                    Email Address
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className="w-full px-4 py-3 bg-linen-white/10 border border-linen-white/20 rounded-lg text-linen-white placeholder-linen-white/60 focus:outline-none focus:border-warm-ochre focus:ring-2 focus:ring-warm-ochre/20 transition-all duration-200"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Moving Details */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <MapPin className="inline w-4 h-4 mr-2" />
                      Moving From
                    </label>
                    <select
                      {...register('movingFrom')}
                      className="w-full px-4 py-3 bg-linen-white/10 border border-linen-white/20 rounded-lg text-linen-white focus:outline-none focus:border-warm-ochre focus:ring-2 focus:ring-warm-ochre/20 transition-all duration-200"
                    >
                      <option value="" className="text-architectural-grey">Select area</option>
                      <option value="Dubai Marina" className="text-architectural-grey">Dubai Marina</option>
                      <option value="Business Bay" className="text-architectural-grey">Business Bay</option>
                      <option value="Downtown Dubai" className="text-architectural-grey">Downtown Dubai</option>
                      <option value="JBR" className="text-architectural-grey">JBR</option>
                      <option value="Dubai Hills" className="text-architectural-grey">Dubai Hills</option>
                      <option value="Abu Dhabi" className="text-architectural-grey">Abu Dhabi</option>
                      <option value="Sharjah" className="text-architectural-grey">Sharjah</option>
                      <option value="Ajman" className="text-architectural-grey">Ajman</option>
                      <option value="Other" className="text-architectural-grey">Other</option>
                    </select>
                    {errors.movingFrom && (
                      <p className="text-red-400 text-sm mt-1">{errors.movingFrom.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <MapPin className="inline w-4 h-4 mr-2" />
                      Moving To
                    </label>
                    <select
                      {...register('movingTo')}
                      className="w-full px-4 py-3 bg-linen-white/10 border border-linen-white/20 rounded-lg text-linen-white focus:outline-none focus:border-warm-ochre focus:ring-2 focus:ring-warm-ochre/20 transition-all duration-200"
                    >
                      <option value="" className="text-architectural-grey">Select area</option>
                      <option value="Dubai Marina" className="text-architectural-grey">Dubai Marina</option>
                      <option value="Business Bay" className="text-architectural-grey">Business Bay</option>
                      <option value="Downtown Dubai" className="text-architectural-grey">Downtown Dubai</option>
                      <option value="JBR" className="text-architectural-grey">JBR</option>
                      <option value="Dubai Hills" className="text-architectural-grey">Dubai Hills</option>
                      <option value="Abu Dhabi" className="text-architectural-grey">Abu Dhabi</option>
                      <option value="Sharjah" className="text-architectural-grey">Sharjah</option>
                      <option value="Ajman" className="text-architectural-grey">Ajman</option>
                      <option value="Other" className="text-architectural-grey">Other</option>
                    </select>
                    {errors.movingTo && (
                      <p className="text-red-400 text-sm mt-1">{errors.movingTo.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Calendar className="inline w-4 h-4 mr-2" />
                      Preferred Move Date
                    </label>
                    <input
                      {...register('moveDate')}
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 bg-linen-white/10 border border-linen-white/20 rounded-lg text-linen-white focus:outline-none focus:border-warm-ochre focus:ring-2 focus:ring-warm-ochre/20 transition-all duration-200"
                    />
                    {errors.moveDate && (
                      <p className="text-red-400 text-sm mt-1">{errors.moveDate.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Home Size
                    </label>
                    <select
                      {...register('homeSize')}
                      className="w-full px-4 py-3 bg-linen-white/10 border border-linen-white/20 rounded-lg text-linen-white focus:outline-none focus:border-warm-ochre focus:ring-2 focus:ring-warm-ochre/20 transition-all duration-200"
                    >
                      <option value="" className="text-architectural-grey">Select size</option>
                      <option value="Studio" className="text-architectural-grey">Studio</option>
                      <option value="1 Bedroom" className="text-architectural-grey">1 Bedroom</option>
                      <option value="2 Bedroom" className="text-architectural-grey">2 Bedroom</option>
                      <option value="3 Bedroom" className="text-architectural-grey">3 Bedroom</option>
                      <option value="4+ Bedroom" className="text-architectural-grey">4+ Bedroom</option>
                      <option value="Villa" className="text-architectural-grey">Villa</option>
                      <option value="Office" className="text-architectural-grey">Office</option>
                    </select>
                    {errors.homeSize && (
                      <p className="text-red-400 text-sm mt-1">{errors.homeSize.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    {...register('message')}
                    rows={4}
                    className="w-full px-4 py-3 bg-linen-white/10 border border-linen-white/20 rounded-lg text-linen-white placeholder-linen-white/60 focus:outline-none focus:border-warm-ochre focus:ring-2 focus:ring-warm-ochre/20 transition-all duration-200 resize-none"
                    placeholder="Tell us about any special requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-architectural-grey"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Get My Free Quote</span>
                      <CheckCircle className="w-5 h-5" />
                    </>
                  )}
                </button>

                <p className="text-xs text-linen-white/60 text-center">
                  Your information is secure and will never be shared with third parties.
                </p>
              </form>
            </motion.div>

            {/* Information Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Quick Response Promise */}
              <div className="bg-warm-ochre/10 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="w-8 h-8 text-warm-ochre" />
                  <h3 className="text-xl font-bold">Quick Response Guarantee</h3>
                </div>
                <p className="text-linen-white/90">
                  We'll contact you within 2 hours with a detailed, 
                  transparent quote - no hidden fees or surprises.
                </p>
              </div>

              {/* What's Included */}
              <div className="bg-linen-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4">Your Free Quote Includes:</h3>
                <ul className="space-y-3">
                  {[
                    'Detailed cost breakdown',
                    'In-home assessment',
                    'Packing materials estimate',
                    'Insurance coverage options',
                    'Timeline planning',
                    'No obligation consultation'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-warm-ochre flex-shrink-0" />
                      <span className="text-linen-white/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div className="bg-linen-white/10 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4">Need to Talk Now?</h3>
                <div className="space-y-3">
                  <a 
                    href="tel:+971501234567"
                    className="flex items-center space-x-3 hover:text-warm-ochre transition-colors duration-200"
                  >
                    <Phone className="w-5 h-5" />
                    <span>+971 50 123 4567</span>
                  </a>
                  <a 
                    href="mailto:quotes@shyftuae.com"
                    className="flex items-center space-x-3 hover:text-warm-ochre transition-colors duration-200"
                  >
                    <Mail className="w-5 h-5" />
                    <span>quotes@shyftuae.com</span>
                  </a>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5" />
                    <span>Available 24/7</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}