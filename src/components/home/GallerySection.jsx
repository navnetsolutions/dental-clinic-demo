'use client';

import Link from 'next/link';
import { Eye, Image as ImageIcon, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/shared/ScrollReveal';

export default function GallerySection() {
  const featuredItems = [
    {
      id: 1,
      title: 'Smile Makeover Case',
      category: 'Clinical Cases',
      description: 'Orthodontics clear aligners alignment completed in 8 months.',
      tag: 'Before/After',
      color: 'from-teal-500/10 to-emerald-500/5',
      hoverColor: 'group-hover:from-teal-500/20 group-hover:to-emerald-500/10',
    },
    {
      id: 3,
      title: 'Premium Dental Operatory',
      category: 'Infrastructure',
      description: 'Hygienic dental chairs equipped with shadowless LEDs and RVG monitors.',
      tag: 'Infrastructure',
      color: 'from-cyan-500/10 to-blue-500/5',
      hoverColor: 'group-hover:from-cyan-500/20 group-hover:to-blue-500/10',
    },
    {
      id: 4,
      title: 'Laser Treatment Setup',
      category: 'Equipments',
      description: 'Soft-tissue diode laser for sutureless cosmetic gum procedures.',
      tag: 'Advanced Tech',
      color: 'from-amber-500/10 to-orange-500/5',
      hoverColor: 'group-hover:from-amber-500/20 group-hover:to-orange-500/10',
    }
  ];

  return (
    <section id="gallery-highlights" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-widest text-brand-teal uppercase block flex items-center justify-center space-x-1">
            <Sparkles className="w-3.5 h-3.5 text-brand-teal animate-subtle-pulse" />
            <span>Visual Showcase</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
            Smile Transformations & Tech Highlights
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Take a visual tour of our state-of-the-art infrastructure, painless equipment setups, and successful clinical alignments.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {featuredItems.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.1} y={15}>
            <div
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between h-full"
            >
              {/* Card Header graphic */}
              <div className={`h-56 bg-gradient-to-br ${item.color} ${item.hoverColor} flex items-center justify-center relative overflow-hidden transition-all duration-300`}>
                <ImageIcon className="w-12 h-12 text-brand-teal/30 group-hover:scale-110 transition-transform duration-500" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-[10px] font-extrabold px-3 py-1 rounded-full uppercase border border-white/20 text-slate-700 tracking-wider">
                  {item.tag}
                </span>

                {/* Overlay Details */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-brand-teal shadow-lg cursor-pointer"
                  >
                    <Link href="/gallery">
                      <Eye className="w-5 h-5" />
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* Text Body */}
              <div className="p-6 space-y-2 flex-grow">
                <span className="text-[10px] font-bold text-brand-teal uppercase tracking-widest block">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-display transition-colors group-hover:text-brand-teal">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Card Footer action */}
              <div className="px-6 pb-6 pt-2 border-t border-slate-50">
                <Link
                  href="/gallery"
                  className="text-xs font-bold text-brand-teal hover:text-brand-deep flex items-center space-x-1.5"
                >
                  <span>Explore Cases</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.2} className="text-center mt-10">
        <Link href="/gallery" className="inline-flex items-center text-sm font-bold text-brand-teal space-x-1 premium-link">
          <span>Explore Smile Gallery & Tours</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </ScrollReveal>
    </section>
  );
}
