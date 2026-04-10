/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { LOGO_URL } from '../constants';

const Hero: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      // Manual scroll calculation to account for fixed header
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      // Update URL hash without jumping, safely ignoring errors in sandboxed environments
      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore SecurityError in restricted environments
      }
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[800px] overflow-hidden bg-[#D6D1C7] group">
      
      {/* Background Image - Dark Luxury */}
      <div className="absolute inset-0 w-full h-full">
        <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=2000" 
            alt="LUMELIA Luxury Background" 
            className="w-full h-full object-cover grayscale contrast-[1.2] brightness-[0.4] animate-[pulse_15s_ease-in-out_infinite_alternate] transition-all duration-1000 ease-out group-hover:scale-105 group-hover:brightness-50"
        />
        {/* Dark Overlay for Depth */}
        <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <div className="animate-fade-in-up w-full max-w-4xl">
          <div className="mb-12 flex justify-center">
            <img 
              src={LOGO_URL} 
              alt="LUMELIA Logo" 
              className="h-32 md:h-48 lg:h-64 w-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            />
          </div>
          
          <h2 className="text-3xl md:text-5xl font-serif font-light text-[#F5F2EB] tracking-widest mb-8 drop-shadow-sm uppercase">
            L'Élégance à <span className="italic">Toute Épreuve.</span>
          </h2>
          
          <p className="max-w-lg mx-auto text-lg md:text-xl text-white/80 font-light leading-relaxed mb-12 text-shadow-sm">
            Votre Armure du Quotidien. <br/>
            Bijoux en Acier 316L Waterproof & Hypoallergéniques.
          </p>
          
          <a 
            href="#products" 
            onClick={(e) => handleNavClick(e, 'products')}
            className="group relative px-10 py-4 bg-[#F5F2EB] text-[#2C2A26] rounded-full text-sm font-semibold uppercase tracking-widest hover:bg-white transition-all duration-500 overflow-hidden shadow-lg hover:shadow-xl inline-block"
          >
            <span className="relative z-10 group-hover:text-[#2C2A26]">Découvrir la collection</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
