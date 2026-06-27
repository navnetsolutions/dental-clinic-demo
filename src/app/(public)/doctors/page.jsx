'use client';

import { useState, useEffect } from 'react';
import { Award, Clock, Heart, Calendar, CheckCircle } from 'lucide-react';
import api from '@/utils/api';
import BookingModal from '@/components/shared/BookingModal';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';


export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await api.get('/doctors?status=Active');
        setDoctors(res.data.data);
      } catch (err) {
        console.error('Failed to fetch doctors:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const activeDoctors = doctors.length > 0 ? doctors : [
    {
      _id: 'd1',
      name: 'Dr. Rahul Kumar',
      role: 'Principal Dentist & Implantologist',
      qualifications: 'BDS, MDS (Oral & Maxillofacial Surgery)',
      experienceYears: 12,
      bio: 'Dr. Rahul Kumar is a renowned dental surgeon and implant specialist with over 12 years of clinical excellence in advanced oral healthcare. He is committed to providing painless dental solutions utilizing modern surgical technologies.',
      specialization: ['Dental Implants', 'Root Canal Treatment', 'Cosmetic Dentistry', 'Oral Surgery'],
      schedule: [
        { day: 'Monday', startTime: '10:00 AM', endTime: '07:00 PM' },
        { day: 'Tuesday', startTime: '10:00 AM', endTime: '07:00 PM' },
        { day: 'Wednesday', startTime: '10:00 AM', endTime: '07:00 PM' },
        { day: 'Thursday', startTime: '10:00 AM', endTime: '07:00 PM' },
        { day: 'Friday', startTime: '10:00 AM', endTime: '07:00 PM' },
        { day: 'Saturday', startTime: '10:00 AM', endTime: '07:00 PM' }
      ]
    }
  ];

  return (
    <div className="py-12 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <ScrollReveal>
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block">
            Clinical Experts
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display">
            Our Specialist Doctors
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto text-sm">
            Meet our MDS-qualified practitioners who are dedicated to offering advanced, painless dental therapies.
          </p>
        </ScrollReveal>
      </section>

      {/* Grid of Doctor Profiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {activeDoctors.map((doc, idx) => (
            <div
              key={doc._id}
              className="bg-white border border-slate-100 p-8 sm:p-12 rounded-3xl shadow-sm hover:shadow-md transition-shadow lg:grid lg:grid-cols-12 lg:gap-12 items-center"
            >
              
              {/* Doctor photo container */}
              <div className="lg:col-span-5 flex justify-center mb-8 lg:mb-0">
                <ScrollReveal x={-20} delay={idx * 0.1}>
                  <div className="w-80 h-96 rounded-3xl bg-slate-800 border border-slate-750 overflow-hidden shadow-xl relative flex flex-col justify-end p-8 text-white group">
                    {/* Background Image */}
                    <motion.img
                      src="/assets/doctor_rahul.jpg"
                      alt={doc.name}
                      className="absolute inset-0 w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />
                    <div className="relative z-10 space-y-1 text-center pointer-events-none">
                      <span className="block text-2xl font-bold font-display">{doc.name}</span>
                      <span className="block text-xs text-teal-300 font-semibold">{doc.role}</span>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Doctor Details */}
              <div className="lg:col-span-7">
                <ScrollReveal x={20} delay={idx * 0.1 + 0.1}>
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                        {doc.name}
                      </h2>
                      <div className="text-sm font-bold text-brand-teal mt-1">
                        {doc.qualifications}
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed">
                      {doc.bio}
                    </p>

                    {/* Specialties */}
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
                        Areas of Expertise
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600">
                        {doc.specialization?.map((spec) => (
                          <div key={spec} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-brand-teal shrink-0" />
                            <span>{spec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Scheduling Hours */}
                    <div className="border-t border-slate-100 pt-6">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-4 flex items-center">
                        <Clock className="w-4 h-4 text-brand-teal mr-2" />
                        <span>Weekly Consultation Schedule</span>
                      </h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        {doc.schedule?.map((item) => (
                          <div key={item.day} className="space-y-0.5">
                            <span className="font-bold text-slate-900 block">{item.day}</span>
                            <span className="text-slate-500 block">{item.startTime} - {item.endTime}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action button */}
                    <div className="pt-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsBookingOpen(true)}
                        className="bg-brand-teal hover:bg-brand-deep text-white py-3.5 px-8 rounded-xl font-bold shadow-lg shadow-brand-teal/20 transition-all cursor-pointer inline-flex items-center space-x-2"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Request Appointment with {doc.name.split(' ')[1] || 'Doctor'}</span>
                      </motion.button>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

            </div>
          ))}
        </div>
      </section>


      {/* Global Booking Modal */}
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      
    </div>
  );
}
