/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#EBE7DE]">
      
      {/* Introduction / Story */}
      <div className="py-24 px-6 md:px-12 max-w-[1800px] mx-auto flex flex-col md:flex-row items-start gap-16 md:gap-32">
        <div className="md:w-1/3">
          <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-tight">
            L'art de la <br/> joaillerie.
          </h2>
        </div>
        <div className="md:w-2/3 max-w-2xl">
          <p className="text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
            Chez Lumelia, nous croyons que chaque bijou raconte une histoire. Nos créations allient élégance intemporelle et design contemporain pour sublimer votre quotidien.
          </p>
          <p className="text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
            Chaque pièce est conçue pour durer, garantissant des créations qui traverseront le temps avec éclat et deviendront des héritages précieux.
          </p>
          <img 
            src="https://images.unsplash.com/photo-1573408301145-b98c4af06b58?auto=format&fit=crop&q=80&w=1200" 
            alt="Lumelia Design Studio" 
            className="w-full h-[400px] object-cover grayscale contrast-[0.9] brightness-110 mt-12"
          />
        </div>
      </div>
    </section>
  );
};

export default About;