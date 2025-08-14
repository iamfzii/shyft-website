'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      location: 'Dubai Marina to Business Bay',
      rating: 5,
      text: 'Absolutely exceptional service! The team was punctual, professional, and handled our belongings with extreme care. Moving from Dubai Marina to Business Bay has never been easier. Their coordinator kept us updated throughout the entire process.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      moveType: 'Apartment Move'
    },
    {
      id: 2,
      name: 'Ahmed Al-Rashid',
      location: 'Abu Dhabi to Dubai',
      rating: 5,
      text: 'Shyft UAE made our inter-emirate move seamless. The transparent pricing with no hidden fees was refreshing. The team was incredibly careful with our furniture and delivered everything in perfect condition. Highly recommended!',
      image: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      moveType: 'Villa Relocation'
    },
    {
      id: 3,
      name: 'Maria Rodriguez',
      location: 'JBR to Downtown Dubai',
      rating: 5,
      text: 'The best moving experience we\'ve ever had! From the initial quote to the final unpacking, everything was handled professionally. The dedicated coordinator made the whole process stress-free. Thank you Shyft UAE!',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      moveType: 'Family Move'
    },
    {
      id: 4,
      name: 'David Thompson',
      location: 'Sharjah to Dubai Hills',
      rating: 5,
      text: 'Outstanding service from start to finish. The team arrived on time, packed everything meticulously, and delivered without a single damaged item. The insurance coverage gave us complete peace of mind throughout the move.',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      moveType: 'Office + Home Move'
    },
    {
      id: 5,
      name: 'Fatima Al-Zahra',
      location: 'Ajman to Abu Dhabi',
      rating: 5,
      text: 'I was worried about moving with young children, but Shyft UAE made it incredibly smooth. The team was patient, efficient, and even helped set up the kids\' rooms first. Exceptional customer service and attention to detail.',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=face',
      moveType: 'Family with Children'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, currentIndex]);

  return (
    <section id="testimonials" className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-architectural-grey mb-6">
            What Our{' '}
            <span className="text-warm-ochre">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Hear from families and businesses 
            who trusted us with their most important moves across the UAE.
          </p>
        </motion.div>

        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main Testimonial Display */}
          <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="p-8 md:p-12"
              >
                {/* Quote Icon */}
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-warm-ochre/10 rounded-full flex items-center justify-center">
                    <Quote className="w-8 h-8 text-warm-ochre" />
                  </div>
                </div>

                {/* Rating Stars */}
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-warm-ochre text-warm-ochre" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-lg md:text-xl text-architectural-grey text-center mb-8 leading-relaxed italic">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                {/* Client Info */}
                <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-warm-ochre/20"
                  />
                  <div className="text-center md:text-left">
                    <div className="font-bold text-architectural-grey text-lg">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {testimonials[currentIndex].location}
                    </div>
                    <div className="text-warm-ochre text-sm font-medium">
                      {testimonials[currentIndex].moveType}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-warm-ochre hover:text-white transition-all duration-300 group z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-warm-ochre hover:text-white transition-all duration-300 group z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-warm-ochre w-8' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          {/* Thumbnail Navigation */}
          <div className="hidden md:flex justify-center space-x-4 mt-8">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                onClick={() => goToSlide(index)}
                className={`text-center p-3 rounded-lg transition-all duration-300 ${
                  currentIndex === index
                    ? 'bg-warm-ochre text-white'
                    : 'bg-white hover:bg-gray-50 text-gray-600'
                }`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mx-auto mb-2"
                />
                <div className="text-xs font-medium">
                  {testimonial.name.split(' ')[0]}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Overall Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16 pt-12 border-t border-gray-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-warm-ochre mb-2">4.9★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-warm-ochre mb-2">157+</div>
              <div className="text-gray-600">Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-warm-ochre mb-2">98%</div>
              <div className="text-gray-600">Recommend Us</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}