/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

const Reassurance: React.FC = () => {
  const items = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .21-.11.4-.29.51l-7.5 4.25a.58.58 0 01-.58 0l-7.5-4.25a.58.58 0 01-.29-.51v-4.25m15.58-4.59l-7.5 4.25a.58.58 0 01-.58 0l-7.5-4.25a.58.58 0 01-.29-.51v-4.25c0-.21.11-.4.29-.51l7.5-4.25a.58.58 0 01.58 0l7.5 4.25c.18.11.29.3.29.51v4.25c0 .21-.11.4-.29.51z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-5.116a1.59 1.59 0 011.592 0L21.75 12M2.25 12l8.954 5.116a1.59 1.59 0 001.592 0L21.75 12" />
        </svg>
      ),
      title: 'Waterproof',
      description: 'Portez-les sous la douche sans crainte.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
        </svg>
      ),
      title: 'Acier 316L',
      description: 'Hypoallergénique et durable.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.129-1.125V11.25c0-.447-.406-.813-.852-.705l-2.314.556a1.125 1.125 0 00-.852 1.092V18.75m-12.75-4.5h12.75m-12.75 0V5.25A2.25 2.25 0 014.5 3h11.25a2.25 2.25 0 012.25 2.25v9" />
        </svg>
      ),
      title: 'Livraison Offerte',
      description: 'Dès 50€ d\'achat.'
    }
  ];

  return (
    <section className="py-20 bg-[#2C2A26] text-[#F5F2EB]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {items.map((item, index) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="p-4 rounded-full bg-white/5 border border-white/10">
                {item.icon}
              </div>
              <h3 className="text-sm font-medium tracking-[0.2em] uppercase">{item.title}</h3>
              <p className="text-sm text-white/60 font-light max-w-[200px]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reassurance;
