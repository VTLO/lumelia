/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

const ShopTheLook: React.FC = () => {
  return (
    <section className="py-24 bg-[#F5F2EB]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1535633302704-10339147213c?auto=format&fit=crop&q=80&w=1000" 
              alt="Shop the Look - Accumulation Lumelia" 
              className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/10"></div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#8C7E6A] font-bold">L'Art du Stacking</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#2C2A26] leading-tight">
                L'Accumulation <br/> <span className="italic">Parfaite</span>
              </h2>
              <p className="text-[#2C2A26]/70 leading-relaxed max-w-md">
                Pourquoi choisir quand vous pouvez tout avoir ? Nous avons sélectionné pour vous l'ensemble idéal pour un look sophistiqué au quotidien.
              </p>
            </div>

            <div className="space-y-6 pt-4">
              <div className="flex items-center justify-between border-b border-[#D6D1C7] pb-4">
                <span className="text-sm font-medium">Le Lot "Éclat Solaire"</span>
                <span className="text-lg font-serif">129,00 €</span>
              </div>
              <p className="text-xs text-[#2C2A26]/50 italic">
                Comprend : Collier Aura (45€), Bracelet Lien (39€) et Bague Éclat (45€).
              </p>
              
              <button className="w-full py-5 bg-[#2C2A26] text-[#F5F2EB] rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#433E38] transition-all duration-300 shadow-xl hover:shadow-2xl">
                Acheter le lot complet
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ShopTheLook;
