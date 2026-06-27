'use client';

import { ShieldAlert, Award, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';
import Counter from '@/components/shared/Counter';


export default function AboutPage() {
  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-teal" />,
      title: 'Hygienic & Sterile',
      description: 'We follow strict European Class B autoclaving sterilization guidelines for every surgical instrument to avoid cross-contamination.'
    },
    {
      icon: <Award className="w-8 h-8 text-brand-teal" />,
      title: 'Clinical Excellence',
      description: 'Led by MDS oral surgeon Dr. Rahul Kumar, we perform advanced procedures with 98% validated long-term success rates.'
    },
    {
      icon: <HeartPulse className="w-8 h-8 text-brand-teal" />,
      title: 'Painless Care',
      description: 'We use high-grade local anesthetics, micro-needles, and rotary endodontics to make dental checkups virtually pain-free.'
    }
  ];

  return (
    <div className="py-12 space-y-20">
      
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <ScrollReveal>
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block">
            Our Identity
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display">
            About Krishna Dental Patna
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Discover the history, clinical values, and advanced equipment behind one of Patna’s highest-rated oral healthcare centers.
          </p>
        </ScrollReveal>
      </section>

      {/* Story Content Block */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          <div className="lg:col-span-6">
            <ScrollReveal x={-20}>
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                  Dedicated to Painless Oral Care & Lasting Smiles
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Established with the goal of bringing international dental care protocols to Bihar, Krishna Dental has grown into a trusted destination for families. Located on the Kankarbagh Main Road in Kumhrar, our clinic specializes in advanced implant surgeries, aesthetic smile enhancements, and single-visit root canals.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Under the leadership of **Dr. Rahul Kumar**, our philosophy centers on conservative, patient-first dentistry. We believe in saving natural teeth whenever possible and explaining every step of the diagnostic analysis before starting treatments.
                </p>
                
                <div className="bg-teal-50 border border-teal-100 p-5 rounded-2xl flex items-start space-x-3 text-slate-700 text-sm">
                  <Sparkles className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-900 mb-1">State-of-the-Art Infrastructure</span>
                    Equipped with digital intraoral cameras, dental X-Rays (RVG), and advanced ergonomic dental chairs to guarantee minimal patient fatigue and precise diagnoses.
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Visual Container */}
          <div className="mt-10 lg:mt-0 lg:col-span-6 flex justify-center">
            <ScrollReveal x={20} delay={0.15}>
              <div className="w-full max-w-md h-[400px] rounded-3xl bg-slate-200 shadow-xl overflow-hidden relative flex flex-col justify-end p-8 text-white bg-gradient-to-tr from-brand-teal to-teal-600">
                <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply pointer-events-none" />
                <div className="relative z-10 space-y-3">
                  <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/20">
                    Kumhrar, Patna Clinic
                  </span>
                  <h3 className="text-2xl font-bold font-display leading-tight">
                    Over <Counter value="5000" suffix="+" /> Happy Patients Managed Successfully
                  </h3>
                  <p className="text-xs text-teal-50">
                    Offering emergency and aesthetic dentistry daily, opposite Kriti Fuel Kankarbagh road.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Why Patients Trust Us
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              We focus on hygiene, expertise, and patient comfort above everything else.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <ScrollReveal key={i} delay={i * 0.1} y={15}>
              <div
                className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-4 h-full"
              >
                <div className="p-3 rounded-2xl bg-teal-50 max-w-max">
                  {v.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-display">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6">
            <h2 className="text-3xl font-bold font-display max-w-xl mx-auto leading-tight">
              Consult Dr. Rahul Kumar For Your Dental Checkup
            </h2>
            <p className="text-slate-400 max-w-md mx-auto text-sm">
              Book online and schedule your visit today. Let’s create a customized plan for your oral health.
            </p>
            <div className="flex justify-center pt-2">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/appointment"
                  className="bg-brand-teal text-white hover:bg-brand-deep font-bold px-8 py-3.5 rounded-xl transition-all shadow-md shadow-brand-teal/20 block"
                >
                  Book Priority Appointment
                </Link>
              </motion.div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      
    </div>
  );
}
