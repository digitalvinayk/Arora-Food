import React, { useState, useEffect } from 'react';
import { APP_NAME, HERO_SLIDES, PLACEHOLDER_IMG_BASE, OFFERS } from '../constants';

interface HeroProps {
  onBookClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000); 

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[90vh] w-full overflow-hidden bg-brand-dark">
      {/* Dynamic Background Slideshow */}
      {HERO_SLIDES.map((slidePrompt, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div 
            className={`absolute inset-0 w-full h-full bg-cover bg-center transform transition-transform duration-[6000ms] ease-out ${
                index === currentSlide ? 'scale-110' : 'scale-100'
            }`}
            style={{ 
                backgroundImage: `url('${PLACEHOLDER_IMG_BASE}/${encodeURIComponent(slidePrompt)}?width=1920&height=1080&nologo=true')`,
            }}
          >
            {/* Gradient Overlay for Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-black/20"></div>
          </div>
        </div>
      ))}

      {/* Floating Particles/Embers Animation Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
         {[...Array(20)].map((_, i) => (
             <div
                key={i}
                className="particle bg-brand-primary blur-[2px]"
                style={{
                    left: `${Math.random() * 100}%`,
                    width: `${Math.random() * 8 + 2}px`,
                    height: `${Math.random() * 8 + 2}px`,
                    animation: `floatUp ${Math.random() * 5 + 5}s linear infinite`,
                    animationDelay: `${Math.random() * 5}s`,
                    opacity: Math.random() * 0.5 + 0.2
                }}
             ></div>
         ))}
      </div>

      {/* Offers Badge - Top Right */}
      <div className="absolute top-24 right-4 md:right-10 z-20 max-w-xs animate-fade-in" style={{ animationDelay: '0.5s' }}>
        <div className="bg-brand-secondary/90 backdrop-blur-md border border-brand-primary/50 p-4 rounded-xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-300">
            <h4 className="text-white font-bold text-center border-b border-white/20 pb-2 mb-2 uppercase tracking-widest text-xs">Special Offer</h4>
            {OFFERS.map((offer, idx) => (
                <p key={idx} className="text-white text-sm font-medium leading-snug mb-2 flex gap-2 items-start">
                    <span className="text-brand-primary text-lg">★</span>
                    {offer}
                </p>
            ))}
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4">
        <h2 className="mb-4 text-brand-primary text-sm md:text-lg font-bold tracking-[0.4em] uppercase animate-fade-in drop-shadow-md">
          A Symphony of Spices
        </h2>
        
        <h1 className="mb-8 font-serif text-6xl md:text-8xl lg:text-9xl text-white font-bold drop-shadow-2xl animate-fade-in tracking-tighter" style={{ animationDelay: '0.1s' }}>
          {APP_NAME}
        </h1>
        
        <p className="max-w-2xl text-lg md:text-2xl text-slate-100 mb-10 font-light leading-relaxed animate-fade-in drop-shadow-lg" style={{ animationDelay: '0.2s' }}>
          Experience the explosion of flavors where <br/>
          <span className="text-brand-primary font-medium italic font-serif">passion meets plate.</span>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <button 
                onClick={onBookClick}
                className="group relative px-10 py-4 bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-bold text-lg rounded-full overflow-hidden shadow-[0_0_20px_rgba(249,115,22,0.6)] hover:shadow-[0_0_40px_rgba(249,115,22,0.8)] transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
            >
                <span className="relative z-10 group-hover:tracking-wider transition-all uppercase text-sm tracking-wide">Reserve Table</span>
            </button>
            <a 
                href="#menu"
                className="px-10 py-4 border border-white/40 hover:bg-white/10 hover:border-white text-white font-medium text-lg rounded-full backdrop-blur-md transition-all duration-300 uppercase text-sm tracking-wide flex items-center gap-2 group"
            >
                Explore Menu
                <span className="group-hover:translate-y-1 transition-transform">↓</span>
            </a>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-500 shadow-sm ${
              index === currentSlide ? 'bg-brand-primary w-12' : 'bg-white/40 hover:bg-white/80 w-8'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;