'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Clock, Tag, Calendar, ChevronRight, CheckCircle, HelpCircle, ArrowLeft } from 'lucide-react';
import api from '@/utils/api';
import BookingModal from '@/components/shared/BookingModal';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function TreatmentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug;

  const [treatment, setTreatment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    if (!slug) return;

    const fetchTreatment = async () => {
      try {
        const res = await api.get(`/treatments/${slug}`);
        setTreatment(res.data.data);
      } catch (err) {
        console.error('Failed to load treatment details:', err.message);
        setError('We could not retrieve the details for this treatment.');
      } finally {
        setLoading(false);
      }
    };

    fetchTreatment();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <svg className="animate-spin h-8 w-8 text-brand-teal" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-slate-500 font-medium">Loading treatment details...</span>
        </div>
      </div>
    );
  }

  if (error || !treatment) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-800">Treatment Not Found</h1>
        <p className="text-slate-500">{error || 'The requested service does not exist.'}</p>
        <div className="pt-4">
          <Link href="/treatments" className="bg-brand-teal text-white px-6 py-2.5 rounded-xl font-semibold shadow-md inline-block">
            Back to Treatments
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back Button */}
      <Link href="/treatments" className="inline-flex items-center text-slate-500 hover:text-brand-teal transition-colors text-sm font-semibold group premium-link">
        <ArrowLeft className="w-4 h-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
        <span>All Treatments</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Treatment details */}
        <div className="lg:col-span-8">
          <ScrollReveal x={-20}>
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 font-display leading-tight">
                  {treatment.name}
                </h1>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
                  {treatment.shortDescription}
                </p>
              </div>

              {/* Quick specs banner */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-brand-teal">
                    <Tag className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Est. Cost</span>
                    <span className="block text-sm font-bold text-slate-800">{treatment.estimatedPrice}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-brand-teal">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Duration</span>
                    <span className="block text-sm font-bold text-slate-800">{treatment.duration || '45 Mins'}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 col-span-2 sm:col-span-1">
                  <div className="p-2.5 rounded-xl bg-teal-50 text-brand-teal">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">Sanitized</span>
                    <span className="block text-sm font-bold text-slate-800">Class B Sterile</span>
                  </div>
                </div>
              </div>

              {/* Procedure Guide & Details */}
              <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display border-b border-slate-100 pb-4">
                  Procedure Guide & Details
                </h2>
                <div className="prose max-w-none text-slate-600 space-y-4">
                  {treatment.fullContent.split('\n\n').map((para, index) => {
                    if (para.startsWith('###')) {
                      return (
                        <h3 key={index} className="text-lg font-bold text-slate-900 font-display pt-3">
                          {para.replace('###', '').trim()}
                        </h3>
                      );
                    }
                    if (para.startsWith('-')) {
                      return (
                        <ul key={index} className="list-disc pl-5 space-y-2">
                          {para.split('\n').map((item, i) => (
                            <li key={i}>{item.replace('-', '').trim()}</li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={index}>{para}</p>;
                  })}
                </div>
              </div>

              {/* Dynamic FAQs list */}
              {treatment.faqs && treatment.faqs.length > 0 && (
                <div className="space-y-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {treatment.faqs.map((faq, index) => (
                      <div key={index} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-2">
                        <div className="flex items-start space-x-2.5 font-bold text-slate-900 font-display text-base">
                          <HelpCircle className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                          <span>{faq.question}</span>
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed pl-7">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Right Side: CTA sidebar cards */}
        <div className="lg:col-span-4">
          <ScrollReveal x={20} delay={0.15}>
            <div className="space-y-6">
              {/* Reservation Card */}
              <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 border border-slate-900 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <h3 className="text-xl font-bold font-display">Schedule Your Visit</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Consult with **Dr. Rahul Kumar** for {treatment.name}. Get priority slot validation online.
                  </p>
                  
                  <div className="border-t border-slate-900 pt-4 space-y-3 text-xs text-slate-400">
                    <div className="flex items-center space-x-2">
                      <span className="text-brand-teal">✓</span>
                      <span>Direct consultation with MDS specialist</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-brand-teal">✓</span>
                      <span>100% digital diagnosis support</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-brand-teal">✓</span>
                      <span>Auto-saved appointment records</span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setIsBookingOpen(true)}
                    className="w-full bg-brand-teal hover:bg-brand-deep text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-brand-teal/20 flex items-center justify-center space-x-2 cursor-pointer mt-4"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Priority Slot</span>
                  </motion.button>
                </div>
              </div>

              {/* Quick Contact Card */}
              <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
                <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Need Immediate Help?</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  If you have an emergency dental pain, feel free to call our main reception.
                </p>
                <div className="space-y-3 pt-2">
                  <motion.a
                    href="tel:+918210508110"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center bg-slate-50 border border-slate-100 text-slate-700 hover:text-brand-teal hover:border-brand-teal py-3 rounded-xl text-sm font-bold transition-all cursor-pointer"
                  >
                    <span>Call +91 82105 08110</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

      </div>

      {/* Booking Modal with preselected ID */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        defaultTreatmentId={treatment._id}
      />
      
    </div>
  );
}
