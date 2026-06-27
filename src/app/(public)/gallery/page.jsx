'use client';

import { useState } from 'react';
import { Sparkles, Eye, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';


export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Clinical Cases', 'Infrastructure', 'Equipments'];

  const galleryItems = [
    {
      id: 1,
      title: 'Smile Makeover Case',
      category: 'Clinical Cases',
      description: 'Orthodontics clear aligners alignment completed in 8 months.',
      tag: 'Before/After'
    },
    {
      id: 2,
      title: 'Class B Autoclave Sterilizer',
      category: 'Equipments',
      description: 'State-of-the-art instrument sterilization system checking safety.',
      tag: 'Sanitization'
    },
    {
      id: 3,
      title: 'Premium Dental Operatory',
      category: 'Infrastructure',
      description: 'Hygienic dental chairs equipped with shadowless LEDs and RVG monitors.',
      tag: 'Infrastructure'
    },
    {
      id: 4,
      title: 'Laser Treatment Setup',
      category: 'Equipments',
      description: 'Soft-tissue diode laser for sutureless cosmetic gum procedures.',
      tag: 'Advanced Tech'
    },
    {
      id: 5,
      title: 'Root Canal Treatment Case',
      category: 'Clinical Cases',
      description: 'Single-sitting RCT completed with composite restoration.',
      tag: 'Before/After'
    },
    {
      id: 6,
      title: 'Clinic Reception Lounge',
      category: 'Infrastructure',
      description: 'Spacious, clean waiting area following air purification protocols.',
      tag: 'Hygiene'
    }
  ];

  const filteredItems = activeTab === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeTab);

  return (
    <div className="py-12 space-y-12">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <ScrollReveal>
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block">
            Visual Tour
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display">
            Smile Gallery & Infrastructure
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto text-sm">
            Explore our sterilization rooms, high-tech dental operatory setups, and successful clinical cases.
          </p>
        </ScrollReveal>
      </section>

      {/* Tabs Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        <div className="bg-slate-100 p-1.5 rounded-2xl flex space-x-2 border border-slate-200 overflow-x-auto max-w-full">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer z-10 ${
                activeTab === tab
                  ? 'text-brand-teal'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="relative z-10">{tab}</span>
              {activeTab === tab && (
                <motion.span
                  layoutId="active-tab"
                  className="absolute inset-0 bg-white rounded-xl shadow-md -z-0"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Grid of items */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between h-full"
              >
                
                {/* Graphic/Image Box */}
                <div className="h-60 bg-gradient-to-br from-brand-teal/10 to-teal-50 flex items-center justify-center relative overflow-hidden group-hover:from-brand-teal/20 transition-colors">
                  <ImageIcon className="w-12 h-12 text-brand-teal/30 group-hover:scale-110 transition-transform duration-300" />
                  <span className="absolute top-4 left-4 bg-white/80 backdrop-blur-md text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border border-white/20 text-slate-700">
                    {item.tag}
                  </span>
                  
                  {/* Overlay details */}
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-brand-teal shadow-lg">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Text Body */}
                <div className="p-6 space-y-2">
                  <span className="text-[10px] font-bold text-brand-teal uppercase tracking-wider block">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 font-display">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Emergency notes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-slate-50 border border-slate-100 p-6 rounded-3xl text-center text-xs text-slate-500 max-w-2xl mx-auto leading-relaxed">
            💡 **Note:** Patient clinical photos (Before & After) are published with written patient consent forms. Individual dental outcomes may vary based on physiological bone structure and hygiene maintenance.
          </div>
        </ScrollReveal>
      </section>

      
    </div>
  );
}
