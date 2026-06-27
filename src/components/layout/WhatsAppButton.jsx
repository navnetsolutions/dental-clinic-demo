import { MessageSquareCode } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  const whatsappNumber = '918210508110';
  const text = encodeURIComponent('Hi Krishna Dental, I would like to enquire about your dental services and book an appointment.');
  const waUrl = `https://wa.me/${whatsappNumber}?text=${text}`;

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1, translateY: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:shadow-emerald-500/20 flex items-center justify-center cursor-pointer"
      aria-label="Contact us on WhatsApp"
    >
      <svg
        className="w-7 h-7 fill-white"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.467.002 9.911-4.393 9.914-9.799.002-2.618-1.01-5.08-2.858-6.93C16.48 2.026 14.021 1 11.408 1 5.943 1 1.499 5.394 1.496 10.802c-.001 1.554.417 3.076 1.21 4.436L1.73 19.9l4.917-1.289z" />
      </svg>
      <span className="absolute right-full mr-3 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap hidden md:inline shadow-md pointer-events-none">
        Chat with us
      </span>
    </motion.a>
  );
}

