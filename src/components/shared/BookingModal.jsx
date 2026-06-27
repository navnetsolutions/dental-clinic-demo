'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, Calendar, User, Phone, Mail, BookOpen, Clock, AlertCircle } from 'lucide-react';
import api from '@/utils/api';
import { motion, AnimatePresence } from 'framer-motion';


export default function BookingModal({ isOpen, onClose, defaultTreatmentId }) {
  const router = useRouter();
  const [treatments, setTreatments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    treatment: '',
    preferredDate: '',
    preferredTimeSlot: '',
    notes: '',
  });

  // Fetch treatments for dropdown selection
  useEffect(() => {
    if (!isOpen) return;

    const fetchTreatments = async () => {
      setLoading(true);
      try {
        const res = await api.get('/treatments?status=Published');
        setTreatments(res.data.data);
        // Prioritize defaultTreatmentId if passed
        if (defaultTreatmentId) {
          setFormData((prev) => ({ ...prev, treatment: defaultTreatmentId }));
        } else if (res.data.data.length > 0) {
          setFormData((prev) => ({ ...prev, treatment: res.data.data[0]._id }));
        }
      } catch (err) {
        console.error('Failed to load treatments:', err.message);
        // Static fallbacks
        const fallbacks = [
          { _id: '1', name: 'Root Canal Treatment' },
          { _id: '2', name: 'Dental Implants' },
          { _id: '3', name: 'Clear Aligners & Braces' },
        ];
        setTreatments(fallbacks);
        const selected = defaultTreatmentId || fallbacks[0]._id;
        setFormData((prev) => ({ ...prev, treatment: selected }));
      } finally {
        setLoading(false);
      }
    };

    fetchTreatments();
  }, [isOpen, defaultTreatmentId]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    // Simple validations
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
        phone: cleanPhone,
      });

      // Clear states & redirect
      setFormData({
        patientName: '',
        phone: '',
        email: '',
        treatment: '',
        preferredDate: '',
        preferredTimeSlot: '',
        notes: '',
      });
      onClose();
      router.push('/thank-you');
    } catch (err) {
      setError(err.message || 'Appointment booking failed. Please try again.');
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
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="relative bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl z-10 border border-slate-100 overflow-hidden"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2 text-brand-teal">
                <Calendar className="w-6 h-6" />
                <h2 className="text-xl font-bold font-display text-slate-900">Book Appointment</h2>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-50 p-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm flex items-center space-x-2 border border-red-100">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Patient Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white transition-all text-slate-900"
                  />
                </div>
              </div>

              {/* Contact Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile"
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white transition-all text-slate-900"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address (Optional)
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@email.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white transition-all text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* Service Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Treatment Required *
                </label>
                <div className="relative">
                  <BookOpen className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                  <select
                    name="treatment"
                    value={formData.treatment}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white transition-all text-slate-900 appearance-none cursor-pointer"
                  >
                    {loading ? (
                      <option>Loading treatments...</option>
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

              {/* Appointment Date and Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Preferred Date */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Booking Date *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      min={minDate}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white transition-all text-slate-900 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Preferred Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      name="preferredTimeSlot"
                      value={formData.preferredTimeSlot}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white transition-all text-slate-900 appearance-none cursor-pointer"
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

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Symptoms / Comments (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="2"
                  placeholder="Briefly describe your symptoms or special requests..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white transition-all text-slate-900"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={submitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-brand-teal hover:bg-brand-deep text-white py-3.5 rounded-xl font-bold shadow-lg shadow-brand-teal/20 transition-all duration-200 flex items-center justify-center space-x-2 mt-2 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <span className="flex items-center space-x-2">
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Submitting Booking...</span>
                  </span>
                ) : (
                  <span>Confirm & Request Appointment</span>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

