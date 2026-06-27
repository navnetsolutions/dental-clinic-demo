'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, User, Phone, Mail, BookOpen, Clock, AlertCircle } from 'lucide-react';
import api from '@/utils/api';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';


export default function AppointmentPage() {
  const router = useRouter();
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    treatment: '',
    preferredDate: '',
    preferredTimeSlot: '',
    notes: '',
  });

  useEffect(() => {
    const fetchTreatments = async () => {
      try {
        const res = await api.get('/treatments?status=Published');
        setTreatments(res.data.data);
        if (res.data.data.length > 0) {
          setFormData(prev => ({ ...prev, treatment: res.data.data[0]._id }));
        }
      } catch (err) {
        console.error('Failed to load treatments:', err.message);
        setTreatments([
          { _id: '1', name: 'Root Canal Treatment' },
          { _id: '2', name: 'Dental Implants' },
          { _id: '3', name: 'Clear Aligners & Braces' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchTreatments();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    if (!formData.patientName || !formData.phone || !formData.treatment || !formData.preferredDate || !formData.preferredTimeSlot) {
      setError('Please fill in all required fields.');
      setSubmitting(false);
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    const rawPhone = formData.phone.replace(/[\s\-\+]/g, '');
    const cleanPhone = rawPhone.length > 10 ? rawPhone.slice(-10) : rawPhone;

    if (!phoneRegex.test(cleanPhone)) {
      setError('Please enter a valid 10-digit mobile number.');
      setSubmitting(false);
      return;
    }

    try {
      await api.post('/appointments', {
        ...formData,
        phone: cleanPhone
      });
      router.push('/thank-you');
    } catch (err) {
      setError(err.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  const timeSlots = [
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '03:00 PM - 04:00 PM',
    '04:00 PM - 05:00 PM',
    '05:00 PM - 06:00 PM',
    '06:00 PM - 07:00 PM',
  ];

  return (
    <div className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <ScrollReveal>
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">Book Priority Appointment</h1>
          <p className="text-slate-500 text-sm">
            Select your preferred treatment, date, and time slot. Our team will verify and contact you.
          </p>
        </div>
      </ScrollReveal>

      {/* Form Container */}
      <ScrollReveal y={25} delay={0.1}>
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm flex items-center space-x-2 border border-red-100">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Patient Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                />
              </div>
            </div>

            {/* Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Email Address (Optional)
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@email.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                  />
                </div>
              </div>
            </div>

            {/* Treatment Select */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Select Dental Treatment *
              </label>
              <div className="relative">
                <BookOpen className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
                <select
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900 appearance-none cursor-pointer"
                >
                  {loading ? (
                    <option>Loading treatment plans...</option>
                  ) : (
                    treatments.map((t) => (
                      <option key={t._id} value={t._id}>
                        {t.name}
                      </option>
                    ))
                  )}
                </select>
              </div>
            </div>

            {/* Date and Time slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Appointment Date *
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  min={minDate}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Preferred Time Slot *
                </label>
                <div className="relative">
                  <Clock className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
                  <select
                    name="preferredTimeSlot"
                    value={formData.preferredTimeSlot}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900 appearance-none cursor-pointer"
                  >
                    <option value="">Select slot</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Symptoms notes */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Symptom Description (Optional)
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Describe what issue you are experiencing..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-brand-teal hover:bg-brand-deep text-white py-4 rounded-xl font-bold shadow-lg shadow-brand-teal/20 transition-all cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {submitting ? 'Confirming details...' : 'Request Priority Booking'}
            </motion.button>
          </form>
        </div>
      </ScrollReveal>
    </div>
  );
}
