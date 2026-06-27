'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, Phone, Calendar, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';


export default function Header({ onBookClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll shadow effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Treatments', path: '/treatments' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Blogs', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-xl bg-brand-teal flex items-center justify-center text-white shadow-md shadow-brand-teal/20 transition-transform duration-300 group-hover:scale-105">
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900 font-display block leading-none">
                KRISHNA
              </span>
              <span className="text-xs font-semibold tracking-widest text-brand-teal uppercase block mt-1 font-sans">
                Dental Clinic
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 hover:text-brand-teal ${
                    isActive ? 'text-brand-teal font-semibold' : 'text-slate-600'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-teal rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Booking CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.a
              href="tel:+918210508110"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center text-slate-700 hover:text-brand-teal transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4 mr-2 text-brand-teal" />
              +91 82105 08110
            </motion.a>
            <motion.button
              onClick={onBookClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-brand-teal text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-brand-teal/20 hover:bg-brand-deep hover:shadow-lg transition-all duration-200 flex items-center space-x-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.9 }}
              className="text-slate-700 hover:text-brand-teal transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl px-4 py-6 space-y-4"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-3 py-2 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-light text-brand-teal'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-brand-teal'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
            <div className="border-t border-slate-100 pt-4 flex flex-col space-y-3">
              <a
                href="tel:+918210508110"
                className="flex items-center justify-center text-slate-700 font-medium py-2 hover:text-brand-teal"
              >
                <Phone className="w-4 h-4 mr-2 text-brand-teal" />
                +91 82105 08110
              </a>
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => {
                  setIsOpen(false);
                  onBookClick();
                }}
                className="w-full bg-brand-teal text-white py-3 rounded-xl font-semibold shadow-md shadow-brand-teal/10 hover:bg-brand-deep flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

  );
}
