'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';


export default function ContactPage() {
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
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError('Failed to dispatch inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <ScrollReveal>
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display">
            Contact & Location Details
          </h1>
          <p className="text-slate-500 text-sm">
            Have an inquiry, or experiencing a dental emergency? Send us a message or call our reception desk directly.
          </p>
        </ScrollReveal>
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Info Sidebar */}
        <div className="lg:col-span-5">
          <ScrollReveal x={-20}>
            <div className="space-y-6">
              <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-6">
                <h2 className="text-xl font-bold text-slate-900 font-display">Clinic Information</h2>
                
                <div className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block mb-1">Our Location</span>
                      Opposite Kriti Fuel, Near Laddu Gopal Sweets, Kankarbagh Main Road, Kumhrar, Patna, Bihar - 800026
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 border-t border-slate-50 pt-4">
                    <Phone className="w-4.5 h-4.5 text-brand-teal shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">Phone Number</span>
                      <a href="tel:+918210508110" className="hover:text-brand-teal transition-colors font-medium">
                        +91 82105 08110
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 border-t border-slate-50 pt-4">
                    <Mail className="w-4.5 h-4.5 text-brand-teal shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">Email Support</span>
                      <a href="mailto:contact@krishnadentalpatna.com" className="hover:text-brand-teal transition-colors">
                        contact@krishnadentalpatna.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 border-t border-slate-50 pt-4">
                    <Clock className="w-4.5 h-4.5 text-brand-teal shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block mb-1">Clinic Timings</span>
                      Monday - Sunday: 10:00 AM - 07:00 PM <br />
                      <span className="text-xs text-brand-teal font-semibold">(Emergency call services active 24/7)</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Simple Mock Maps Container */}
              <div className="h-60 rounded-3xl bg-slate-100 border border-slate-200 overflow-hidden relative flex items-center justify-center text-slate-400">
                <span className="text-xs text-center p-4">
                  📍 Google Maps Embed Visual <br />
                  <span className="font-bold text-slate-800">Opposite Kriti Fuel, Kankarbagh Main Road</span>
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <ScrollReveal x={20} delay={0.15}>
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900 font-display">Send Direct Message</h2>
                <p className="text-slate-500 text-xs sm:text-sm">
                  Complete this form and our receptionist will reply to you within 24 hours.
                </p>
              </div>

              {success ? (
                <div className="bg-emerald-50 text-emerald-800 p-5 rounded-2xl border border-emerald-100 space-y-3">
                  <div className="flex items-center space-x-2 font-bold text-emerald-900">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Message Dispatched!</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    We have received your message. Our dental care advisor will reach out to you shortly via phone or email.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="text-xs font-bold text-brand-teal hover:underline pt-2 block"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm flex items-center space-x-2 border border-red-100">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Name *</label>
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
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Phone *</label>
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
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email Address"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Ask a question about treatment pricing, schedules, or teeth issues..."
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-brand-teal hover:bg-brand-deep text-white py-3.5 rounded-xl font-bold shadow-lg shadow-brand-teal/20 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                  </motion.button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>

      </div>
      
    </div>

  );
}
