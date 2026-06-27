import Link from 'next/link';
import { Heart, Phone, Mail, MapPin, Clock, Star } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const treatments = [
    { name: 'Root Canal Treatment', path: '/treatments/root-canal-treatment' },
    { name: 'Dental Implants', path: '/treatments/dental-implants' },
    { name: 'Clear Aligners & Braces', path: '/treatments/clear-aligners-braces' },
    { name: 'Cosmetic Dentistry', path: '/treatments/cosmetic-dentistry' },
    { name: 'Teeth Whitening', path: '/treatments/teeth-whitening' },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Clinic Identity */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-9 h-9 rounded-lg bg-brand-teal flex items-center justify-center text-white">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-display">
                KRISHNA DENTAL
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Premium Dental Clinic & Implant Centre in Patna. Dedicated to delivering advanced oral healthcare and painless treatments under the guidance of Dr. Rahul Kumar.
            </p>
            {/* Google Rating Badge */}
            <div className="flex items-center space-x-2 bg-slate-900/60 border border-slate-800 p-3 rounded-xl max-w-max">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>
              <div className="text-xs font-semibold text-white">
                4.9/5 <span className="text-slate-400 font-normal">(560+ Reviews on Google)</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 font-display">
              Clinic Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-brand-teal transition-colors">About Our Clinic</Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-brand-teal transition-colors">Meet Doctors</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-teal transition-colors">Smile Gallery</Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-brand-teal transition-colors">Patient Reviews</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-teal transition-colors">Health Blogs</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-teal transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Popular Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 font-display">
              Our Treatments
            </h3>
            <ul className="space-y-3 text-sm">
              {treatments.map((t) => (
                <li key={t.name}>
                  <Link href={t.path} className="hover:text-brand-teal transition-colors">
                    {t.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/treatments" className="text-brand-teal hover:underline text-xs font-semibold">
                  View All Treatments →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts and Hours */}
          <div className="space-y-4 text-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-1 font-display">
              Connect With Us
            </h3>
            <div className="flex items-start space-x-3 text-slate-400">
              <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
              <span>
                Opposite Kriti Fuel, Near Laddu Gopal Sweets, Kankarbagh Main Road, Kumhrar, Patna, Bihar - 800026
              </span>
            </div>
            <div className="flex items-center space-x-3 text-slate-400">
              <Phone className="w-4 h-4 text-brand-teal shrink-0" />
              <a href="tel:+918210508110" className="hover:text-brand-teal transition-colors">
                +91 82105 08110
              </a>
            </div>
            <div className="flex items-center space-x-3 text-slate-400">
              <Mail className="w-4 h-4 text-brand-teal shrink-0" />
              <a href="mailto:contact@krishnadentalpatna.com" className="hover:text-brand-teal transition-colors">
                contact@krishnadentalpatna.com
              </a>
            </div>
            <div className="flex items-start space-x-3 text-slate-400 pt-2 border-t border-slate-900">
              <Clock className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block">Working Hours</span>
                Mon - Sun: 10:00 AM - 07:00 PM
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Krishna Dental Clinic. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-slate-400">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-400">Terms of Service</Link>
            <Link href="/admin/login" className="text-slate-600 hover:text-brand-teal transition-colors font-medium">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
