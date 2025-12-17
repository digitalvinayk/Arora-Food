import React, { useState, useEffect } from 'react';
import { APP_NAME } from '../constants';

interface NavbarProps {
  onBookClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-transparent ${
        isScrolled ? 'bg-brand-dark/95 backdrop-blur-md shadow-2xl border-slate-800 py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-white font-serif font-bold text-2xl shadow-lg shadow-brand-primary/20 transform hover:rotate-3 transition-transform">
                A
            </div>
            <h1 className={`font-serif font-bold text-2xl tracking-tight transition-colors duration-300 ${isScrolled ? 'text-white' : 'text-white drop-shadow-md'}`}>
                {APP_NAME}
            </h1>
        </div>

        <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-slate-200 hover:text-brand-primary transition-colors font-medium text-sm tracking-wide uppercase">Home</a>
            <a href="#menu" className="text-slate-200 hover:text-brand-primary transition-colors font-medium text-sm tracking-wide uppercase">Menu</a>
            <a href="#footer" className="text-slate-200 hover:text-brand-primary transition-colors font-medium text-sm tracking-wide uppercase">Contact</a>
            <button 
                onClick={onBookClick}
                className="px-6 py-2.5 bg-brand-primary hover:bg-brand-accent text-white rounded-full font-bold transition-all shadow-lg hover:shadow-brand-primary/40 transform hover:-translate-y-0.5 text-sm uppercase tracking-wider"
            >
                Reserve Table
            </button>
        </div>

        <button className="md:hidden text-white p-2" onClick={onBookClick}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;