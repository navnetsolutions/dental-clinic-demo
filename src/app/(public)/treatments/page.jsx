'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import api from '@/utils/api';
import BookingModal from '@/components/shared/BookingModal';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function TreatmentsPage() {
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const res = await api.get('/treatments?status=Published');
        setTreatments(res.data.data);
      } catch (err) {
        console.error('Failed to fetch treatments:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTreatments();
  }, []);

  const activeTreatments = treatments.length > 0 ? treatments : [
    {
      _id: '1',
      name: 'Root Canal Treatment',
      slug: 'root-canal-treatment',
      shortDescription: 'Save your natural teeth from deep infection with our painless, advanced single-sitting root canal treatment.',
      estimatedPrice: '₹2,500 - ' + '₹5,000',
      duration: '45 Mins'
    },
    {
      _id: '2',
      name: 'Dental Implants',
      slug: 'dental-implants',
      shortDescription: 'Restore your smile and chewing function with premium, permanent dental implants that look and feel like natural teeth.',
      estimatedPrice: '₹18,000 - ' + '₹35,000',
      duration: '60 Mins'
    },
    {
      _id: '3',
      name: 'Clear Aligners & Braces',
      slug: 'clear-aligners-braces',
      shortDescription: 'Straighten your teeth invisibly and comfortably with custom-fit clear aligners and modern orthodontic braces.',
      estimatedPrice: '₹40,000 - ' + '₹1,50,000',
      duration: '30 Mins'
    }
  ];

  return (
    <div className="py-12 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <ScrollReveal>
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block">
            Clinical Treatments
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display">
            Dental Care Services
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto text-sm">
            Browse through our modern dental therapies. Click on any treatment to view the procedure guide, prices, and FAQs.
          </p>
        </ScrollReveal>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeTreatments.map((t, index) => (
            <ScrollReveal key={t._id} delay={index * 0.08} y={15}>
              <div
                className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm hover:shadow-xl hover:border-brand-teal/20 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group h-full"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-brand-teal flex items-center justify-center font-bold text-xl">
                    🦷
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 font-display transition-colors group-hover:text-brand-teal">
                    {t.name}
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {t.shortDescription}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div>
                      <span className="text-slate-400 block mb-0.5">Est. Price:</span>
                      <span className="font-bold text-slate-800 block">{t.estimatedPrice}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-0.5">Duration:</span>
                      <span className="font-bold text-slate-800 block">{t.duration || '30-45 Mins'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-50 flex items-center justify-between">
                  <Link
                    href={`/treatments/${t.slug}`}
                    className="text-sm font-bold text-brand-teal hover:text-brand-deep flex items-center space-x-1.5 premium-link"
                  >
                    <span>Learn Procedure</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsBookingOpen(true)}
                    className="text-xs font-bold bg-teal-50 text-brand-teal px-3 py-1.5 rounded-lg hover:bg-brand-teal hover:text-white transition-colors cursor-pointer"
                  >
                    Book Slot
                  </motion.button>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Global Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      
    </div>
  );
}
