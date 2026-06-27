'use client';

import { useState, useEffect } from 'react';
import { Star, MessageSquare, AlertCircle, CheckCircle, Smile } from 'lucide-react';
import api from '@/utils/api';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';


export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [formData, setFormData] = useState({
    patientName: '',
    treatment: '',
    rating: 5,
    review: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const fetchReviews = async () => {
    try {
      const res = await api.get('/testimonials?approved=true');
      setTestimonials(res.data.data);
    } catch (err) {
      console.error('Failed to load testimonials:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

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
    }
  ];

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setSubmitting(true);

    if (!formData.patientName || !formData.review) {
      setError('Please provide your name and review text.');
      setSubmitting(false);
      return;
    }

    try {
      await api.post('/testimonials', formData);
      setSuccess(true);
      setFormData({
        patientName: '',
        treatment: '',
        rating: 5,
        review: '',
      });
    } catch (err) {
      setError(err.message || 'Failed to submit review.');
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
            Patient Experience
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display">
            What Our Patients Say
          </h1>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            We take immense pride in delivering top-quality oral healthcare. Here are verified reviews from patients treated by Dr. Rahul Kumar.
          </p>

          {/* Aggregate Ratings Badge */}
          <div className="flex items-center justify-center space-x-2.5 pt-4">
            <div className="bg-amber-100 text-amber-800 text-sm font-extrabold px-3 py-1 rounded-lg">
              4.9 ★
            </div>
            <span className="text-slate-600 text-sm font-medium">
              Based on 560+ Google Business Reviews
            </span>
          </div>
        </ScrollReveal>
      </section>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Testimonials List */}
        <div className="lg:col-span-7">
          <ScrollReveal x={-20}>
            <div className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display flex items-center mb-6">
                <MessageSquare className="w-5 h-5 text-brand-teal mr-2" />
                <span>Patient Feedback ({activeTestimonials.length})</span>
              </h2>

              <div className="space-y-6">
                {activeTestimonials.map((t, index) => (
                  <ScrollReveal key={t._id} delay={index * 0.08} y={15}>
                    <div
                      className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 relative flex flex-col justify-between h-full"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex text-amber-500">
                            {[...Array(t.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-amber-500" />
                            ))}
                          </div>
                          <span className="bg-brand-light text-brand-teal text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                            {t.treatment || 'General Treatment'}
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed italic">
                          "{t.review}"
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-50 text-xs">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                            {t.patientName.charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 block">{t.patientName}</span>
                            <span className="text-slate-400 block">Verified Patient</span>
                          </div>
                        </div>
                        <span className="text-slate-400 italic">
                          Source: {t.source || 'Website'}
                        </span>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Submit Review Card */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <ScrollReveal x={20} delay={0.15}>
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900 font-display">Share Your Experience</h2>
                <p className="text-slate-500 text-xs sm:text-sm">
                  Treated by Dr. Rahul Kumar? Share your feedback to help other patient decisions.
                </p>
              </div>

              {success ? (
                <div className="bg-emerald-50 text-emerald-800 p-5 rounded-2xl border border-emerald-100 space-y-3">
                  <div className="flex items-center space-x-2 font-bold text-emerald-900">
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Review Submitted!</span>
                  </div>
                  <p className="text-xs leading-relaxed">
                    Thank you for your feedback! Your review has been saved and will go live once reviewed by our clinic administrator.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="text-xs font-bold text-brand-teal hover:underline pt-2 block"
                  >
                    Submit another review
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm flex items-center space-x-2 border border-red-100">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Patient Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.patientName}
                      onChange={(e) => setFormData(p => ({ ...p, patientName: e.target.value }))}
                      placeholder="Enter your name"
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                    />
                  </div>

                  {/* Treatment */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Treatment Received
                    </label>
                    <input
                      type="text"
                      value={formData.treatment}
                      onChange={(e) => setFormData(p => ({ ...p, treatment: e.target.value }))}
                      placeholder="e.g. Root Canal, Dental Implant"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                    />
                  </div>

                  {/* Star Rating selection */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Rating *
                    </label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <motion.button
                          key={star}
                          type="button"
                          whileHover={{ scale: 1.15 }}
                          whileTap={{ scale: 0.85 }}
                          onClick={() => setFormData(p => ({ ...p, rating: star }))}
                          className="text-slate-300 hover:text-amber-400 focus:outline-none cursor-pointer"
                        >
                          <Star
                            className={`w-8 h-8 ${
                              formData.rating >= star
                                ? 'text-amber-500 fill-amber-500'
                                : 'text-slate-300'
                            }`}
                          />
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Review *
                    </label>
                    <textarea
                      value={formData.review}
                      onChange={(e) => setFormData(p => ({ ...p, review: e.target.value }))}
                      rows="3"
                      placeholder="Write details about the treatment, cleanliness, and behavior..."
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-brand-teal focus:bg-white text-slate-900"
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-brand-teal hover:bg-brand-deep text-white py-3.5 rounded-xl font-bold shadow-lg shadow-brand-teal/20 transition-all cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Submitting Review...</span>
                    ) : (
                      <span>Submit Patient Review</span>
                    )}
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
