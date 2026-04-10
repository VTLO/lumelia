/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const ServiceClient: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'faq' | 'delivery' | 'contact'>('faq');

  const faqs = [
    {
      q: "Les bijoux Lumelia sont-ils vraiment waterproof ?",
      a: "Oui, absolument. Grâce à l'acier 316L et au placage PVD, vous pouvez porter nos bijoux sous la douche, à la piscine ou à la mer sans qu'ils ne perdent leur couleur."
    },
    {
      q: "Est-ce que les bijoux provoquent des allergies ?",
      a: "Non. L'acier 316L est un métal hypoallergénique utilisé dans le milieu médical. Il ne contient pas de nickel et ne verdit pas la peau."
    },
    {
      q: "Quels sont les délais de livraison ?",
      a: "Nous expédions vos commandes sous 24h à 48h. La livraison via Mondial Relay prend généralement 3 à 5 jours ouvrés."
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-[#F5F2EB]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-serif text-[#2C2A26]">Service Client</h1>
            <p className="text-[#2C2A26]/60">Nous sommes là pour vous accompagner.</p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center space-x-8 border-b border-[#D6D1C7]">
            {(['faq', 'delivery', 'contact'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-xs font-bold uppercase tracking-[0.2em] transition-all relative ${
                  activeTab === tab ? 'text-[#2C2A26]' : 'text-[#2C2A26]/40 hover:text-[#2C2A26]'
                }`}
              >
                {tab === 'faq' ? 'FAQ' : tab === 'delivery' ? 'Livraison' : 'Contact'}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8C7E6A]"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === 'faq' && (
                <motion.div
                  key="faq"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  {faqs.map((faq, i) => (
                    <div key={i} className="space-y-3">
                      <h3 className="text-lg font-serif text-[#2C2A26]">{faq.q}</h3>
                      <p className="text-[#2C2A26]/70 leading-relaxed font-light">{faq.a}</p>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'delivery' && (
                <motion.div
                  key="delivery"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="bg-white p-8 rounded-2xl shadow-sm space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-[#F5F2EB] rounded-full flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-[#8C7E6A]">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.129-1.125V11.25c0-.447-.406-.813-.852-.705l-2.314.556a1.125 1.125 0 00-.852 1.092V18.75m-12.75-4.5h12.75m-12.75 0V5.25A2.25 2.25 0 014.5 3h11.25a2.25 2.25 0 012.25 2.25v9" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-serif">Mondial Relay</h3>
                    </div>
                    <p className="text-[#2C2A26]/70 leading-relaxed">
                      Nous privilégions Mondial Relay pour son efficacité et son coût réduit. 
                      <strong> Livraison offerte dès 50€ d'achat.</strong>
                    </p>
                    <ul className="space-y-3 text-sm text-[#2C2A26]/80">
                      <li className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-[#8C7E6A] rounded-full"></span>
                        <span>Expédition sous 24/48h</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-[#8C7E6A] rounded-full"></span>
                        <span>Suivi en temps réel</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-[#8C7E6A] rounded-full"></span>
                        <span>Retrait flexible en point relais</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}

              {activeTab === 'contact' && (
                <motion.div
                  key="contact"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-[#2C2A26]/50">Nom</label>
                        <input type="text" className="w-full bg-white border border-[#D6D1C7] rounded-lg px-4 py-3 focus:outline-none focus:border-[#8C7E6A] transition-colors" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-[#2C2A26]/50">Email</label>
                        <input type="email" className="w-full bg-white border border-[#D6D1C7] rounded-lg px-4 py-3 focus:outline-none focus:border-[#8C7E6A] transition-colors" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-[#2C2A26]/50">Message</label>
                      <textarea rows={5} className="w-full bg-white border border-[#D6D1C7] rounded-lg px-4 py-3 focus:outline-none focus:border-[#8C7E6A] transition-colors resize-none"></textarea>
                    </div>
                    <button type="submit" className="w-full py-4 bg-[#2C2A26] text-[#F5F2EB] rounded-lg text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#433E38] transition-all">
                      Envoyer le message
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceClient;
