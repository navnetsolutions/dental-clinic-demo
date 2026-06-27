'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, Map, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setSubmitting(true);

    if (!formData.name || !formData.phone || !formData.message) {
      setError('Please fill in your name, phone number, and message.');
      setSubmitting(false);
      return;
    }

    try {
      // Simulate submission/API endpoint for general contact messages
      await new Promise(resolve => setTimeout(resolve, 1200));
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError('Failed to dispatch inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact-us" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
            Contact & Location Details
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Have a question about treatment pricing, scheduling, or a dental emergency? Send us a message or contact us directly.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12 items-stretch">
        
        {/* Info Sidebar */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <ScrollReveal x={-20} className="h-full flex flex-col justify-between space-y-6">
            
            {/* Info Card */}
            <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm space-y-6 flex-grow">
              <h3 className="text-xl font-bold text-slate-900 font-display">Clinic Information</h3>
              
              <div className="space-y-5 text-sm text-slate-600">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block mb-0.5">Our Location</span>
                    <span className="leading-relaxed">
                      Opposite Kriti Fuel, Near Laddu Gopal Sweets, Kankarbagh Main Road, Kumhrar, Patna, Bihar - 800026
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 border-t border-slate-50 pt-4">
                  <Phone className="w-4.5 h-4.5 text-brand-teal shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block mb-0.5">Phone Number</span>
                    <a href="tel:+918210508110" className="hover:text-brand-teal transition-colors font-semibold">
                      +91 82105 08110
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 border-t border-slate-50 pt-4">
                  <Mail className="w-4.5 h-4.5 text-brand-teal shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block mb-0.5">Email Support</span>
                    <a href="mailto:contact@krishnadentalpatna.com" className="hover:text-brand-teal transition-colors font-medium">
                      contact@krishnadentalpatna.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 border-t border-slate-50 pt-4">
                  <Clock className="w-4.5 h-4.5 text-brand-teal shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block mb-0.5">Clinic Timings</span>
                    <span>Monday - Sunday: 10:00 AM - 07:00 PM</span>
                    <span className="text-xs text-brand-teal font-bold block mt-1">
                      (Emergency services active 24/7)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Styled Maps Widget */}
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-md relative overflow-hidden flex flex-col justify-between h-56 text-white group">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
              
              <div className="space-y-2 relative z-10">
                <div className="flex items-center space-x-2 text-teal-400">
                  <Map className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Easy Navigation</span>
                </div>
                <h4 className="text-lg font-bold font-display">Find Us on Google Maps</h4>
                <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
                  Located right on Kankarbagh Main Road in Kumhrar, Patna. Opposite Kriti Fuel Station.
                </p>
              </div>

              <div className="relative z-10 pt-4">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://maps.google.com/?q=Krishna+Dental+Patna"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-brand-teal hover:bg-teal-500 text-white font-bold py-2.5 px-5 rounded-xl shadow-lg transition-colors text-xs cursor-pointer"
                >
                  <span>Open Directions Map</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
              </div>
            </div>

          </ScrollReveal>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm flex flex-col justify-between h-full">
          <ScrollReveal x={20} delay={0.15} className="h-full flex flex-col justify-between">
            <div className="space-y-6">
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900 font-display">Send Direct Message</h3>
                <p className="text-slate-500 text-xs sm:text-sm">
                  Fill in your details below and our dental care advisor will reply to you within 24 hours.
                </p>
              </div>

              {success ? (
                <div className="bg-emerald-50 text-emerald-800 p-6 rounded-2xl border border-emerald-100 space-y-3 my-4">
                  <div className="flex items-center space-x-2 font-bold text-emerald-900">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Inquiry Dispatched Successfully!</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed">
                    Thank you for reaching out to us. We have received your query. Our clinical desk officer will contact you shortly via phone or email.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="text-xs font-bold text-brand-teal hover:underline pt-2 block"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="bg-red-50 text-red-600 p-3.5 rounded-xl text-sm flex items-center space-x-2 border border-red-100">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Your Mobile"
                        required
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5">Your Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Ask about dental treatment cost, clinic timings, or consult details..."
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-brand-teal hover:bg-brand-deep text-white py-4 rounded-xl font-bold shadow-lg shadow-brand-teal/20 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 mt-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending inquiry...' : 'Send Message'}</span>
                  </motion.button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
}
