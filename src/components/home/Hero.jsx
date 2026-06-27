import { Calendar, Phone, ArrowRight, ShieldCheck, Award, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Counter from '../shared/Counter';

export default function Hero({ onBookClick }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 140,
        damping: 18,
      },
    },
  };

  const visualVariants = {
    hidden: { opacity: 0, scale: 0.96, x: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 90,
        damping: 18,
        delay: 0.45,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-24 lg:py-28">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 -z-10 translate-x-1/3 -translate-y-1/4 transform opacity-20">
        <div className="w-[600px] h-[600px] rounded-full bg-brand-teal blur-3xl" />
      </div>
      <div className="absolute bottom-0 left-0 -z-10 -translate-x-1/4 translate-y-1/4 transform opacity-10">
        <div className="w-[400px] h-[400px] rounded-full bg-amber-500 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Hero text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left space-y-6"
          >
            
            {/* GMB rating snapshot */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-brand-light border border-teal-100 px-3 py-1.5 rounded-full"
            >
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">
                Patna’s Top-Rated Dental Clinic (4.9 Stars, 560+ Reviews)
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight font-display tracking-tight"
            >
              Experience Painless, <br />
              <span className="text-brand-teal">Advanced Dentistry</span> <br />
              at Krishna Dental
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl sm:mx-auto lg:mx-0"
            >
              Restore your smile and oral health under the clinical excellence of <strong>Dr. Rahul Kumar</strong>. We offer world-class dental implants, single-visit root canals, clear aligners, and cosmetic smile makeovers in Kumhrar, Patna.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center sm:justify-center lg:justify-start gap-4 pt-2"
            >
              <motion.button
                onClick={onBookClick}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-brand-teal text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-brand-teal/20 hover:bg-brand-deep hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </motion.button>
              <motion.a
                href="#treatments"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 hover:text-brand-teal hover:border-brand-teal px-8 py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all duration-200"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </motion.div>

            {/* Micro stats banner */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100"
            >
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 font-display">
                  <Counter value="12" suffix="+" />
                </span>
                <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Years Exp</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 font-display">
                  <Counter value="5000" suffix="+" />
                </span>
                <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Happy Smiles</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 font-display">
                  <Counter value="98" suffix="%" />
                </span>
                <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Success Rate</span>
              </div>
            </motion.div>

          </motion.div>

          {/* Hero visual cards block */}
          <motion.div
            variants={visualVariants}
            initial="hidden"
            animate="visible"
            className="mt-12 sm:mt-16 lg:mt-0 lg:col-span-5 relative flex items-center justify-center"
          >
            
            {/* Main Visual Box */}
            <div className="relative w-80 h-96 sm:w-96 sm:h-[450px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl p-8 flex flex-col justify-end text-white group">
              {/* Background Image */}
              <motion.img
                src="/assets/clinic_interior.jpg"
                alt="Krishna Dental Clinic Interior"
                className="absolute inset-0 w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent pointer-events-none" />
              
              <div className="relative z-10 space-y-3 pointer-events-none">
                <div className="bg-white/20 backdrop-blur-md border border-white/20 p-2.5 rounded-2xl max-w-max">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-display leading-tight">
                  Modern Clinic & Advanced Sanitization
                </h3>
                <p className="text-xs text-teal-50/90 leading-relaxed">
                  Equipped with digital X-Rays, automated autoclaves, and German equipment to deliver international healthcare protocols right in Patna.
                </p>
              </div>
            </div>

            {/* floating absolute cards */}
            <motion.div
              initial={{ opacity: 0, y: 15, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              whileHover={{ rotate: 0, scale: 1.05, y: -4 }}
              transition={{ type: 'spring', stiffness: 350, damping: 15 }}
              className="absolute -top-6 -left-6 bg-white border border-slate-100 p-4 rounded-2xl shadow-xl flex items-center space-x-3 max-w-xs cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-brand-teal">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">ISO Certified Clinic</span>
                <span className="block text-[10px] text-slate-400">100% Sanitized & Safe</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: 2 }}
              whileHover={{ rotate: 0, scale: 1.05, y: -4 }}
              transition={{ type: 'spring', stiffness: 350, damping: 15 }}
              className="absolute -bottom-6 -right-6 bg-white border border-slate-100 p-4 rounded-2xl shadow-xl flex items-center space-x-3 max-w-xs cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                <Star className="w-6 h-6 fill-amber-500" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">Dr. Rahul Kumar</span>
                <span className="block text-[10px] text-slate-400">MDS (Oral & Maxillofacial Surgeon)</span>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}

