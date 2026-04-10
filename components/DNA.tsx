/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

const DNA: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-[#F5F2EB]">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-serif text-[#2C2A26]">Notre ADN</h1>
            <div className="w-24 h-px bg-[#8C7E6A] mx-auto"></div>
            <p className="text-xl text-[#2C2A26]/70 font-light italic">L'Élégance à Toute Épreuve : Votre Armure du Quotidien.</p>
          </div>

          {/* Section 1: Acier 316L */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif text-[#2C2A26]">L'Acier 316L</h2>
              <p className="text-[#2C2A26]/80 leading-relaxed">
                Aussi appelé acier chirurgical, le 316L est le cœur de nos créations. Sa particularité ? Il est totalement <strong>inoxydable</strong> et <strong>hypoallergénique</strong>. 
              </p>
              <p className="text-[#2C2A26]/80 leading-relaxed">
                Contrairement au laiton ou à l'argent qui s'oxydent au contact de l'eau ou de l'acidité de la peau, l'acier 316L conserve son éclat année après année.
              </p>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl bg-black">
              <img 
                src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800" 
                alt="Acier 316L Qualité Chirurgicale" 
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
              />
            </div>
          </div>

          {/* Section 2: Placage PVD */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
            <div className="md:order-2 space-y-6">
              <h2 className="text-3xl font-serif text-[#2C2A26]">Le Placage PVD</h2>
              <p className="text-[#2C2A26]/80 leading-relaxed">
                Le PVD (Physical Vapor Deposition) est un procédé de métallisation sous vide. C'est la technique la plus résistante au monde pour dorer des bijoux.
              </p>
              <p className="text-[#2C2A26]/80 leading-relaxed">
                L'or est pulvérisé sur l'acier à un niveau moléculaire, créant une fusion indestructible. C'est ce qui nous permet de vous garantir des bijoux <strong>100% Waterproof</strong>.
              </p>
            </div>
            <div className="md:order-1 aspect-square rounded-2xl overflow-hidden shadow-xl bg-black">
              <img 
                src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=800" 
                alt="Placage PVD Indestructible" 
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
              />
            </div>
          </div>

          {/* Conclusion */}
          <div className="bg-[#2C2A26] p-12 rounded-3xl text-[#F5F2EB] text-center space-y-6 shadow-2xl">
            <h3 className="text-2xl font-serif">Votre Liberté</h3>
            <p className="text-white/70 font-light max-w-2xl mx-auto">
              Ne retirez plus vos bijoux pour faire du sport, aller à la plage ou prendre votre douche. Lumelia est conçue pour vivre avec vous, sans compromis.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DNA;
