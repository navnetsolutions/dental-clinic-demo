'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import BookingModal from '@/components/shared/BookingModal';

export default function PublicLayout({ children }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Dynamic Navigation Header */}
      <Header onBookClick={() => setIsBookingOpen(true)} />
      
      {/* Page Content */}
      <main className="flex-grow pt-24">
        {children}
      </main>

      {/* Dynamic Footer */}
      <Footer />

      {/* Bouncing WhatsApp Widget */}
      <WhatsAppButton />

      {/* Global Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}
