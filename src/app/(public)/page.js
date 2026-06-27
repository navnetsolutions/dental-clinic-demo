'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Sparkles, Heart, Star, CheckCircle, ArrowRight, ShieldCheck, MapPin, Phone, Calendar } from 'lucide-react';
import Hero from '../../components/home/Hero';
import api from '../../utils/api';
import BookingModal from '../../components/shared/BookingModal';
import ScrollReveal from '@/components/shared/ScrollReveal';
import { motion } from 'framer-motion';
import GallerySection from '@/components/home/GallerySection';
import TestimonialsCarousel from '@/components/home/TestimonialsCarousel';
import ContactSection from '@/components/home/ContactSection';


export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [treatments, setTreatments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchHomeContent = async () => {
      try {
        // Run fetches concurrently
        const [treatmentsRes, doctorsRes, testimonialsRes] = await Promise.allSettled([
          api.get('/treatments?status=Published'),
          api.get('/doctors?status=Active'),
          api.get('/testimonials?approved=true'),
        ]);

        if (treatmentsRes.status === 'fulfilled') setTreatments(treatmentsRes.value.data.data);
        if (doctorsRes.status === 'fulfilled') setDoctors(doctorsRes.value.data.data);
        if (testimonialsRes.status === 'fulfilled') setTestimonials(testimonialsRes.value.data.data);
      } catch (err) {
        console.error('API fetch failed, falling back to static lists:', err.message);
      }
    };

    fetchHomeContent();
  }, []);

  // Safe fallbacks if MongoDB database is empty on first load
  const activeTreatments = treatments.length > 0 ? treatments : [
    {
      _id: '1',
      name: 'Root Canal Treatment',
      slug: 'root-canal-treatment',
      shortDescription: 'Save your natural teeth from deep infection with our painless, advanced single-sitting root canal treatment.',
      estimatedPrice: '₹2,500 - ₹5,000',
    },
    {
      _id: '2',
      name: 'Dental Implants',
      slug: 'dental-implants',
      shortDescription: 'Restore your smile and chewing function with premium, permanent dental implants that look and feel like natural teeth.',
      estimatedPrice: '₹18,000 - ₹35,000',
    },
    {
      _id: '3',
      name: 'Clear Aligners & Braces',
      slug: 'clear-aligners-braces',
      shortDescription: 'Straighten your teeth invisibly and comfortably with custom-fit clear aligners and modern orthodontic braces.',
      estimatedPrice: '₹40,000 - ₹1,50,000',
    }
  ];

  const activeDoctors = doctors.length > 0 ? doctors : [
    {
      _id: 'd1',
      name: 'Dr. Rahul Kumar',
      role: 'Principal Dentist & Implantologist',
      qualifications: 'BDS, MDS (Oral & Maxillofacial Surgery)',
      experienceYears: 12,
      bio: 'Dr. Rahul Kumar is a renowned dental surgeon and implant specialist with over 12 years of clinical excellence in advanced oral healthcare. He is committed to providing painless dental solutions utilizing modern surgical technologies.',
      specialization: ['Dental Implants', 'Root Canal Treatment', 'Cosmetic Dentistry', 'Oral Surgery'],
    }
  ];

  const activeTestimonials = testimonials.length > 0 ? testimonials : [
    {
      _id: 't1',
      patientName: 'Amit Verma',
      treatment: 'Dental Implants',
      rating: 5,
      review: 'Visited Krishna Dental for my fathers tooth implant. Dr. Rahul Kumar is highly experienced and explained the procedure in detail. The operation was totally painless and success rate was great. Clean clinic!',
    },
    {
      _id: 't2',
      patientName: 'Sanjana Singh',
      treatment: 'Root Canal Treatment',
      rating: 5,
      review: 'I had severe toothache and went to Dr. Rahul. He did root canal treatment and it was so smooth. Highly hygienic clinic, follow all Covid and safety measures. Best dentist in Patna.',
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO BLOCK */}
      <Hero onBookClick={() => setIsBookingOpen(true)} />

      {/* 2. CORE TREATMENTS SECTION */}
      <section id="treatments" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block">
              Specialized Care
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
              Premium Dental Treatments We Offer
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We provide a wide range of state-of-the-art general and cosmetic dental procedures utilizing advanced materials and sanitization protocols.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {activeTreatments.map((t, index) => (
            <ScrollReveal key={t._id} delay={index * 0.1} y={15}>
              <div
                className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-brand-teal/20 transition-all duration-300 flex flex-col justify-between group h-full"
              >
                <div className="space-y-4">
                  {/* Tooth Icon placeholder styling */}
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-brand-teal flex items-center justify-center font-bold">
                    🦷
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 font-display transition-colors group-hover:text-brand-teal">
                    {t.name}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    {t.shortDescription}
                  </p>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Estimated Pricing:</span>
                    <span className="font-bold text-slate-800">{t.estimatedPrice}</span>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-50 flex items-center justify-between">
                  <Link
                    href={`/treatments/${t.slug}`}
                    className="text-sm font-bold text-brand-teal hover:text-brand-deep flex items-center space-x-1.5"
                  >
                    <span>Learn Procedure</span>
                    <ArrowRight className="w-4 h-4" />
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
        <ScrollReveal delay={0.2} className="text-center mt-10">
          <Link href="/treatments" className="inline-flex items-center text-sm font-bold text-brand-teal space-x-1 premium-link">
            <span>View All Clinical Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

      </section>

      {/* 3. MEET THE DOCTOR SECTION */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeDoctors.map((doc) => (
            <div key={doc._id} className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
              
              {/* Doctor Bio */}
              <div className="lg:col-span-7">
                <ScrollReveal x={-25}>
                  <div className="space-y-6">
                    <span className="text-xs font-bold tracking-widest text-teal-400 uppercase block">
                      Expert Clinician
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight">
                      Meet {doc.name}
                    </h2>
                    <div className="text-teal-300 font-semibold text-sm sm:text-base font-display">
                      {doc.role} | {doc.qualifications}
                    </div>
                    
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {doc.bio}
                    </p>

                    {/* Specialties checklist */}
                    <div className="grid grid-cols-2 gap-3 text-sm pt-2">
                      {doc.specialization?.map((spec) => (
                        <div key={spec} className="flex items-center space-x-2 text-slate-300">
                          <CheckCircle className="w-4.5 h-4.5 text-teal-400 shrink-0" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsBookingOpen(true)}
                        className="bg-brand-teal hover:bg-teal-500 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg shadow-teal-500/10 transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        <Calendar className="w-5 h-5" />
                        <span>Consult with Doctor</span>
                      </motion.button>
                      <motion.a
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        href="tel:+918210508110"
                        className="border border-slate-700 hover:border-slate-500 text-white font-semibold py-3.5 px-8 rounded-xl flex items-center justify-center space-x-2 transition-colors"
                      >
                        <Phone className="w-4.5 h-4.5" />
                        <span>Call +91 82105 08110</span>
                      </motion.a>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Doctor Visual Card */}
              <div className="mt-12 lg:mt-0 lg:col-span-5 flex justify-center">
                <ScrollReveal x={25} delay={0.15}>
                  <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl bg-slate-800 border border-slate-750 overflow-hidden shadow-2xl flex flex-col justify-end p-8 text-white group">
                    {/* Background Image */}
                    <motion.img
                      src="/assets/doctor_rahul.jpg"
                      alt={doc.name}
                      className="absolute inset-0 w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
                    <div className="relative z-10 text-center space-y-2 pointer-events-none">
                      <span className="block text-2xl font-bold font-display">{doc.name}</span>
                      <span className="block text-xs text-teal-400 font-semibold">{doc.role}</span>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

            </div>
          ))}
        </div>
      </section>


      {/* 4. CLINIC GALLERY & VISUAL Showcase */}
      <GallerySection />

      {/* 5. PATIENT REVIEWS & GOOGLE FEED */}
      <TestimonialsCarousel testimonials={activeTestimonials} />

      {/* 6. CONTACT & LOCATION SECTION */}
      <ContactSection />

      {/* 5. DYNAMIC BOOKING BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-gradient-to-tr from-brand-teal to-teal-800 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <h2 className="text-3xl font-extrabold font-display leading-tight">
                Ready to Restore Your Smile?
              </h2>
              <p className="text-teal-50 text-sm leading-relaxed">
                Book a priority appointment with Dr. Rahul Kumar today. Get a direct slots selection, transparent fees, and painless experience.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setIsBookingOpen(true)}
                className="bg-white text-brand-teal hover:bg-slate-50 font-extrabold py-4 px-8 rounded-xl shadow-lg transition-colors flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment Now</span>
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="tel:+918210508110"
                className="border border-white/20 hover:bg-white/10 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center space-x-2 transition-colors"
              >
                <Phone className="w-4.5 h-4.5" />
                <span>Call +91 82105 08110</span>
              </motion.a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Secondary popup manager */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      
    </div>
  );
}

