
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { Product, Customer, LoadingState } from '../types';
import { db, handleFirestoreError, OperationType } from '../src/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface CheckoutProps {
  items: Product[];
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack }) => {
  const [customer, setCustomer] = useState<Customer>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
  });
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setStatus(LoadingState.LOADING);
    const path = 'orders';
    try {
      await addDoc(collection(db, path), {
        customer,
        items: items.map(item => item.name),
        total,
        status: 'Pending',
        createdAt: serverTimestamp()
      });
      
      setStatus(LoadingState.SUCCESS);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
      setStatus(LoadingState.ERROR);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  if (status === LoadingState.SUCCESS) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F2EB] px-6">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="w-20 h-20 bg-[#2C2A26] rounded-full flex items-center justify-center mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h1 className="text-3xl font-serif text-[#2C2A26]">Merci pour votre commande !</h1>
          <p className="text-[#5D5A53]">Votre demande a été enregistrée avec succès. Nous vous contacterons très prochainement par e-mail.</p>
          <button 
            onClick={onBack}
            className="inline-block px-8 py-4 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-sm font-medium hover:bg-[#363430] transition-colors"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24 px-6 bg-[#F5F2EB] animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-12"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Retour à la boutique
        </button>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Form */}
          <div>
            <h1 className="text-3xl font-serif text-[#2C2A26] mb-4">Paiement</h1>
            <p className="text-sm text-[#5D5A53] mb-12">Veuillez remplir vos informations pour finaliser votre commande.</p>
            
            <div className="space-y-12">
              {/* Section 1: Contact */}
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Informations de contact</h2>
                <div className="space-y-4">
                   <input 
                    required
                    type="email" 
                    name="email"
                    placeholder="Adresse e-mail" 
                    value={customer.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                   />
                </div>
              </div>

              {/* Section 2: Shipping */}
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Adresse de livraison</h2>
                <div className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                      <input 
                        required
                        type="text" 
                        name="firstName"
                        placeholder="Prénom" 
                        value={customer.firstName}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                      <input 
                        required
                        type="text" 
                        name="lastName"
                        placeholder="Nom" 
                        value={customer.lastName}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                   </div>
                   <input 
                    required
                    type="text" 
                    name="address"
                    placeholder="Adresse" 
                    value={customer.address}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                   />
                   <div className="grid grid-cols-2 gap-4">
                      <input 
                        required
                        type="text" 
                        name="city"
                        placeholder="Ville" 
                        value={customer.city}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                      <input 
                        required
                        type="text" 
                        name="zipCode"
                        placeholder="Code postal" 
                        value={customer.zipCode}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                   </div>
                </div>
              </div>

              <div>
                <button 
                    type="submit"
                    disabled={status === LoadingState.LOADING || items.length === 0}
                    className="w-full py-5 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-sm font-medium hover:bg-[#363430] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {status === LoadingState.LOADING ? 'Traitement en cours...' : `Confirmer la commande — ${total}€`}
                </button>
                {status === LoadingState.ERROR && (
                  <p className="text-red-500 text-xs mt-4 text-center">Une erreur est survenue. Veuillez réessayer.</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Summary */}
          <div className="lg:pl-12 lg:border-l border-[#D6D1C7]">
            <h2 className="text-xl font-serif text-[#2C2A26] mb-8">Résumé de la commande</h2>
            
            <div className="space-y-6 mb-8">
               {items.map((item, idx) => (
                 <div key={idx} className="flex gap-4">
                    <div className="w-16 h-16 bg-[#EBE7DE] relative">
                       <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                       <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#2C2A26] text-white text-[10px] flex items-center justify-center rounded-full">1</span>
                    </div>
                    <div className="flex-1">
                       <h3 className="font-serif text-[#2C2A26] text-base">{item.name}</h3>
                       <p className="text-xs text-[#A8A29E]">{item.category}</p>
                    </div>
                    <span className="text-sm text-[#5D5A53]">{item.price}€</span>
                 </div>
               ))}
            </div>

            <div className="border-t border-[#D6D1C7] pt-6 space-y-2">
              <div className="flex justify-between text-sm text-[#5D5A53]">
                 <span>Sous-total</span>
                 <span>{subtotal}€</span>
              </div>
              <div className="flex justify-between text-sm text-[#5D5A53]">
                 <span>Livraison</span>
                 <span>Gratuite</span>
              </div>
            </div>
            
            <div className="border-t border-[#D6D1C7] mt-6 pt-6">
               <div className="flex justify-between items-center">
                 <span className="font-serif text-xl text-[#2C2A26]">Total</span>
                 <div className="flex items-end gap-2">
                   <span className="text-xs text-[#A8A29E] mb-1">EUR</span>
                   <span className="font-serif text-2xl text-[#2C2A26]">{total}€</span>
                 </div>
               </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;