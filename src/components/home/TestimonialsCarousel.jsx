'use client';

import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function TestimonialsCarousel({ testimonials = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayTimer = useRef(null);

  // Safe fallback reviews
  const activeTestimonials = testimonials.length > 0 ? testimonials : [
    {
      _id: 't1',
      patientName: 'Amit Verma',
      treatment: 'Dental Implants',
      rating: 5,
      review: 'Visited Krishna Dental for my fathers tooth implant. Dr. Rahul Kumar is highly experienced and explained the procedure in detail. The operation was totally painless and success rate was great. Clean clinic!',
      source: 'Google'
    },
    {
      _id: 't2',
      patientName: 'Sanjana Singh',
      treatment: 'Root Canal Treatment',
      rating: 5,
      review: 'I had severe toothache and went to Dr. Rahul. He did root canal treatment and it was so smooth. Highly hygienic clinic, follow all Covid and safety measures. Best dentist in Patna.',
      source: 'Google'
    },
    {
      _id: 't3',
      patientName: 'Raman Khanna',
      treatment: 'Clear Aligners',
      rating: 5,
      review: 'Exceptional aligners treatment. Very professional staff and clear explanation of progress at every visit. The clinic environment is clean and safe.',
      source: 'Google'
    }
  ];

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % activeTestimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + activeTestimonials.length) % activeTestimonials.length);
  };

  // Autoplay setup
  useEffect(() => {
    if (!isHovered) {
      autoPlayTimer.current = setInterval(handleNext, 6000);
    }
    return () => {
      if (autoPlayTimer.current) {
        clearInterval(autoPlayTimer.current);
      }
    };
  }, [isHovered, activeTestimonials.length]);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.35 },
        scale: { duration: 0.35 }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.25 }
      }
    })
  };

  const currentItem = activeTestimonials[currentIndex];

  return (
    <section id="testimonials-carousel" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block flex items-center justify-center space-x-1">
            <MessageSquare className="w-3.5 h-3.5 text-brand-teal" />
            <span>Patient Feedback</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
            What Our Happy Patients Say
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Read verified reviews from people who restored their smiles at Krishna Dental.
          </p>

          {/* Aggregate Rating */}
          <div className="inline-flex items-center justify-center space-x-2 bg-amber-50 border border-amber-100 px-3.5 py-1 rounded-full text-xs font-bold text-slate-800 pt-0.5">
            <span className="text-amber-600">4.9 ★</span>
            <span className="text-slate-400">|</span>
            <span>560+ Google Verified Reviews</span>
          </div>
        </div>
      </ScrollReveal>

      {/* Carousel block */}
      <div 
        className="mt-12 relative max-w-4xl mx-auto min-h-[300px]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="overflow-hidden relative px-4 py-8">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            {currentItem && (
              <motion.div
                key={currentItem._id || currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-md hover:shadow-xl transition-shadow duration-300 relative flex flex-col justify-between"
              >
                {/* Decorative quote icon */}
                <div className="absolute right-8 top-8 text-brand-teal/5 pointer-events-none">
                  <Quote className="w-24 h-24 stroke-[1.5]" />
                </div>

                <div className="space-y-6 relative z-10">
                  {/* Star rating & treatment tag */}
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-500">
                      {[...Array(currentItem.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <span className="bg-brand-light text-brand-teal text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-teal-50">
                      {currentItem.treatment || 'General care'}
                    </span>
                  </div>

                  {/* Review Text */}
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed italic font-medium">
                    "{currentItem.review}"
                  </p>
                </div>

                {/* Patient Profile Footer */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100 relative z-10">
                  <div className="flex items-center space-x-3.5">
                    <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600 text-base">
                      {currentItem.patientName ? currentItem.patientName.charAt(0) : 'P'}
                    </div>
                    <div>
                      <span className="block text-base font-bold text-slate-900 leading-tight">
                        {currentItem.patientName}
                      </span>
                      <span className="block text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
                        Verified Patient
                      </span>
                    </div>
                  </div>

                  <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2.5 py-1 rounded-md">
                    {currentItem.source || 'Google Review'}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div className="absolute -left-4 sm:-left-16 top-1/2 -translate-y-1/2 z-20">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrev}
            className="w-11 h-11 rounded-full bg-white border border-slate-100 shadow-md text-slate-600 hover:text-brand-teal flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
        </div>

        <div className="absolute -right-4 sm:-right-16 top-1/2 -translate-y-1/2 z-20">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            className="w-11 h-11 rounded-full bg-white border border-slate-100 shadow-md text-slate-600 hover:text-brand-teal flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center space-x-2.5 mt-8">
        {activeTestimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > currentIndex ? 1 : -1);
              setCurrentIndex(i);
            }}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === i ? 'bg-brand-teal w-6' : 'bg-slate-200 hover:bg-slate-350'
            }`}
          />
        ))}
      </div>

      <ScrollReveal delay={0.2} className="text-center mt-12">
        <Link href="/testimonials" className="inline-flex items-center text-sm font-bold text-brand-teal space-x-1 premium-link">
          <span>Read All Patient Experiences & Submit Review</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </ScrollReveal>
    </section>
  );
}
