'use client';

import Link from 'next/link';
import { CheckCircle, MapPin, Phone, MessageSquare, Clock, ArrowRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function ThankYouPage() {
  const whatsappNumber = '918210508110';
  const text = encodeURIComponent('Hi Krishna Dental, I just submitted an appointment request on your website. Please confirm my slot.');
  const waUrl = `https://wa.me/${whatsappNumber}?text=${text}`;

  return (
    <div className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Visual Success Header */}
      <div className="text-center space-y-4">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 350, damping: 18, delay: 0.1 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 mb-2 border border-emerald-100 shadow-md"
        >
          <CheckCircle className="w-10 h-10 fill-emerald-50" />
        </motion.div>
        <ScrollReveal delay={0.1}>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
            Appointment Request Received!
          </h1>
          <p className="text-slate-500 text-sm max-w-lg mx-auto mt-2">
            Thank you for choosing Krishna Dental. Your online lead record has been registered. An email notification has been dispatched to our receptionist desk.
          </p>
        </ScrollReveal>
      </div>

      {/* Next Steps Instructions */}
      <ScrollReveal delay={0.2}>
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 font-display">What Happens Next?</h2>
          <div className="space-y-4 text-sm text-slate-600">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-teal-50 text-brand-teal font-bold flex items-center justify-center shrink-0 text-xs">
                1
              </div>
              <div>
                <span className="font-bold text-slate-950 block">Phone Verification</span>
                Our receptionist will call you within **2 hours** (during clinic hours) to finalize the exact appointment slot and allocate the consulting doctor.
              </div>
            </div>

            <div className="flex items-start space-x-3 border-t border-slate-50 pt-4">
              <div className="w-6 h-6 rounded-full bg-teal-50 text-brand-teal font-bold flex items-center justify-center shrink-0 text-xs">
                2
              </div>
              <div>
                <span className="font-bold text-slate-950 block">Arrive Early</span>
                Please reach the clinic **10 minutes before** your scheduled time slot to fill out the patient medical checklist.
              </div>
            </div>
            
            <div className="flex items-start space-x-3 border-t border-slate-50 pt-4">
              <div className="w-6 h-6 rounded-full bg-teal-50 text-brand-teal font-bold flex items-center justify-center shrink-0 text-xs">
                3
              </div>
              <div>
                <span className="font-bold text-slate-950 block">Need Instant Confirmation?</span>
                You can instantly trigger a WhatsApp ping to speed up our validation checks.
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Location Card */}
      <ScrollReveal delay={0.3}>
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-4 text-xs sm:text-sm text-slate-600">
            <h3 className="text-base font-bold text-slate-900 font-display flex items-center">
              <MapPin className="w-4 h-4 text-brand-teal mr-1.5" />
              <span>Clinic Address</span>
            </h3>
            <p className="leading-relaxed">
              Opposite Kriti Fuel, Near Laddu Gopal Sweets, Kankarbagh Main Road, Kumhrar, Patna, Bihar - 800026
            </p>
            <div className="space-y-2 pt-1 border-t border-slate-200">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-brand-teal" />
                <span>10:00 AM - 07:00 PM (Mon-Sun)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-brand-teal" />
                <span>+91 82105 08110</span>
              </div>
            </div>
          </div>

          {/* Action Widgets */}
          <div className="flex flex-col justify-center space-y-3">
            <motion.a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-bold transition-all shadow-md shadow-emerald-500/10 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <MessageSquare className="w-4.5 h-4.5" />
              <span>Confirm via WhatsApp</span>
            </motion.a>
            
            <motion.a
              href="tel:+918210508110"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white border border-slate-200 hover:border-brand-teal text-slate-700 hover:text-brand-teal py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Call Reception</span>
            </motion.a>
          </div>
        </div>
      </ScrollReveal>

      {/* Back to Home CTA */}
      <div className="text-center pt-2">
        <ScrollReveal delay={0.4}>
          <Link
            href="/"
            className="inline-flex items-center text-sm font-bold text-brand-teal space-x-1.5 premium-link"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
        </ScrollReveal>
      </div>

    </div>
  );
}
