/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  
  // Mock sizes for demonstration if not in data
  const sizes = ['S', 'M', 'L'];
  const showSizes = product.category === 'Accessoires';

  return (
    <div className="pt-24 min-h-screen bg-[#F5F2EB] animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Retour à la boutique
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left: Main Image Only */}
          <div className="flex flex-col gap-4">
            <div className="w-full aspect-[4/5] bg-[#EBE7DE] overflow-hidden">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover animate-fade-in-up"
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-center max-w-xl">
             <span className="text-sm font-medium text-[#A8A29E] uppercase tracking-widest mb-2">{product.category}</span>
             <h1 className="text-4xl md:text-5xl font-serif text-[#2C2A26] mb-4">{product.name}</h1>
             <span className="text-2xl font-light text-[#2C2A26] mb-8">{product.price}€</span>
             
             <p className="text-[#5D5A53] leading-relaxed font-light text-lg mb-8 border-b border-[#D6D1C7] pb-8">
               {product.longDescription || product.description}
               <br/><br/>
               <span className="text-[#2C2A26] font-medium">Portez-le sous la douche, il ne verdira jamais votre peau.</span>
             </p>

             {showSizes && (
                <div className="mb-8">
                  <span className="block text-xs font-bold uppercase tracking-widest text-[#2C2A26] mb-4">Choisir la taille</span>
                  <div className="flex gap-4">
                    {sizes.map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 flex items-center justify-center border transition-all duration-300 ${
                          selectedSize === size 
                            ? 'border-[#2C2A26] bg-[#2C2A26] text-[#F5F2EB]' 
                            : 'border-[#D6D1C7] text-[#5D5A53] hover:border-[#2C2A26]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
             )}

             <div className="flex flex-col gap-4">
               <button 
                 onClick={() => onAddToCart(product)}
                 className="w-full py-6 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-[0.2em] text-xs font-bold hover:bg-[#433E38] transition-all shadow-xl hover:shadow-2xl rounded-full"
               >
                 Ajouter au panier — {product.price}€
               </button>
               <ul className="mt-8 space-y-3 text-xs text-[#5D5A53] uppercase tracking-widest">
                 {product.features.map((feature, idx) => (
                   <li key={idx} className="flex items-center gap-3">
                     <span className="w-1.5 h-1.5 bg-[#8C7E6A] rounded-full"></span>
                     {feature}
                   </li>
                 ))}
                 <li className="flex items-center gap-3">
                   <span className="w-1.5 h-1.5 bg-[#8C7E6A] rounded-full"></span>
                   Acier 316L & Placage PVD Or 18K
                 </li>
                 <li className="flex items-center gap-3">
                   <span className="w-1.5 h-1.5 bg-[#8C7E6A] rounded-full"></span>
                   100% Waterproof & Hypoallergénique
                 </li>
               </ul>
             </div>
          </div>

        </div>

        {/* Cross-selling Section */}
        <div className="mt-32 border-t border-[#D6D1C7] pt-24">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#8C7E6A] font-bold">Complétez votre look</span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#2C2A26]">Se porte parfaitement avec...</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Simple placeholder for cross-selling items */}
            <div className="text-center space-y-4">
              <div className="aspect-square bg-[#EBE7DE] rounded-xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1611085583191-a3b13b844297?auto=format&fit=crop&q=80&w=400" alt="Assorti" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xs font-medium uppercase tracking-widest">Bague Éclat</h4>
              <p className="text-sm font-serif">45,00 €</p>
            </div>
            <div className="text-center space-y-4">
              <div className="aspect-square bg-[#EBE7DE] rounded-xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=400" alt="Assorti" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-xs font-medium uppercase tracking-widest">Bracelet Lien</h4>
              <p className="text-sm font-serif">39,00 €</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
