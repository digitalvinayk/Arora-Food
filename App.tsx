import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import BookingAgent from './components/BookingAgent';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-dark font-sans text-brand-light">
      <Navbar onBookClick={() => setIsBookingOpen(true)} />
      
      <main>
        <Hero onBookClick={() => setIsBookingOpen(true)} />
        <MenuSection />
      </main>

      <Footer />
      
      <WhatsAppButton />
      
      {/* 
        This is the Booking Agent Button that appears bottom right.
        It toggles the chat window. 
      */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isBookingOpen && (
            <button 
                onClick={() => setIsBookingOpen(true)}
                className="flex items-center gap-3 px-5 py-3 bg-brand-primary hover:bg-brand-accent text-white rounded-full shadow-lg shadow-brand-primary/40 hover:scale-105 transition-all duration-300 group"
            >
                <span className="font-bold">Book Table</span>
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                </span>
            </button>
        )}
      </div>

      <BookingAgent isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}

export default App;