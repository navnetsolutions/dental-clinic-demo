import { Calendar, Phone, ArrowRight, ShieldCheck, Award, Star } from 'lucide-react';

export default function Hero({ onBookClick }) {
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
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left space-y-6">
            
            {/* GMB rating snapshot */}
            <div className="inline-flex items-center space-x-2 bg-brand-light border border-teal-100 px-3 py-1.5 rounded-full">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800">
                Patna’s Top-Rated Dental Clinic (4.9 Stars, 560+ Reviews)
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight font-display tracking-tight">
              Experience Painless, <br />
              <span className="text-brand-teal">Advanced Dentistry</span> <br />
              at Krishna Dental
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl sm:mx-auto lg:mx-0">
              Restore your smile and oral health under the clinical excellence of <strong>Dr. Rahul Kumar</strong>. We offer world-class dental implants, single-visit root canals, clear aligners, and cosmetic smile makeovers in Kumhrar, Patna.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center sm:justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto bg-brand-teal text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-brand-teal/20 hover:bg-brand-deep hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </button>
              <a
                href="#treatments"
                className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 hover:text-brand-teal hover:border-brand-teal px-8 py-4 rounded-xl font-semibold flex items-center justify-center space-x-2 transition-all duration-200"
              >
                <span>Explore Treatments</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Micro stats banner */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100">
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 font-display">12+</span>
                <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Years Exp</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 font-display">5,000+</span>
                <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Happy Smiles</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-slate-900 font-display">98%</span>
                <span className="block text-xs text-slate-500 font-medium uppercase tracking-wider">Success Rate</span>
              </div>
            </div>

          </div>

          {/* Hero visual cards block */}
          <div className="mt-12 sm:mt-16 lg:mt-0 lg:col-span-5 relative flex items-center justify-center">
            
            {/* Main Visual Box */}
            <div className="relative w-80 h-96 sm:w-96 sm:h-[450px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl p-8 flex flex-col justify-end text-white animate-subtle-pulse group">
              {/* Background Image */}
              <img
                src="/assets/clinic_interior.jpg"
                alt="Krishna Dental Clinic Interior"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
              
              <div className="relative z-10 space-y-3">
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
            <div className="absolute -top-6 -left-6 bg-white border border-slate-100 p-4 rounded-2xl shadow-xl flex items-center space-x-3 max-w-xs transform -rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-brand-teal">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">ISO Certified Clinic</span>
                <span className="block text-[10px] text-slate-400">100% Sanitized & Safe</span>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white border border-slate-100 p-4 rounded-2xl shadow-xl flex items-center space-x-3 max-w-xs transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                <Star className="w-6 h-6 fill-amber-500" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">Dr. Rahul Kumar</span>
                <span className="block text-[10px] text-slate-400">MDS (Oral & Maxillofacial Surgeon)</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
