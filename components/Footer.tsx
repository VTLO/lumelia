/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email) return;
    setSubscribeStatus('loading');
    setTimeout(() => {
      setSubscribeStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <footer className="bg-[#EBE7DE] pt-24 pb-12 px-6 text-[#5D5A53]">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-4">
          <div className="mb-6">
            <img 
              src="/logo.png" 
              alt="Lumelia Logo" 
              className="h-12 w-auto object-contain" 
              onError={(e) => { 
                e.currentTarget.style.display = 'none'; 
                e.currentTarget.nextElementSibling?.classList.remove('hidden'); 
              }} 
            />
            <h4 className="hidden text-2xl font-serif text-[#2C2A26]">Lumelia</h4>
          </div>
          <p className="max-w-xs font-light leading-relaxed">
            L'excellence de la haute joaillerie.
            Des créations uniques pour sublimer chaque instant.
          </p>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Boutique</h4>
          <ul className="space-y-4 font-light">
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Toutes les créations</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Nouveautés</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Bagues</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#2C2A26] transition-colors underline-offset-4 hover:underline">Colliers</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Légal</h4>
          <ul className="space-y-4 font-light text-[10px] uppercase tracking-widest">
            <li><a href="#" className="hover:text-[#2C2A26] transition-colors">CGV</a></li>
            <li><a href="#" className="hover:text-[#2C2A26] transition-colors">Mentions Légales</a></li>
            <li><a href="#" className="hover:text-[#2C2A26] transition-colors">Confidentialité</a></li>
            <li><a href="#" className="hover:text-[#2C2A26] transition-colors">Retours</a></li>
            <li><a href="#admin" onClick={(e) => onLinkClick(e, 'admin')} className="hover:text-[#2C2A26] transition-colors opacity-40 hover:opacity-100">Admin</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Newsletter</h4>
          <p className="text-sm text-[#5D5A53] mb-4">Rejoignez le club Lumelia. Recevez nos conseils d'entretien exclusifs et 10% de réduction sur votre première commande.</p>
          <div className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="email@adresse.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={subscribeStatus === 'loading' || subscribeStatus === 'success'}
              className="bg-transparent border-b border-[#A8A29E] py-2 text-lg outline-none focus:border-[#2C2A26] transition-colors placeholder-[#A8A29E]/70 text-[#2C2A26] disabled:opacity-50" 
            />
            <button 
              onClick={handleSubscribe}
              disabled={subscribeStatus !== 'idle' || !email}
              className="self-start text-sm font-medium uppercase tracking-widest mt-2 hover:text-[#2C2A26] disabled:cursor-default disabled:hover:text-[#5D5A53] disabled:opacity-50 transition-opacity"
            >
              {subscribeStatus === 'idle' && 'S\'abonner'}
              {subscribeStatus === 'loading' && 'Inscription...'}
              {subscribeStatus === 'success' && 'Inscrit'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-20 pt-8 border-t border-[#D6D1C7] flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest opacity-60 space-y-4 md:space-y-0">
        <p>© {new Date().getFullYear()} LUMELIA. TVA non applicable, art. 293 B du CGI.</p>
        <div className="flex gap-8">
          <p>SIRET: En cours</p>
          <p>Hébergé par Google Cloud</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
