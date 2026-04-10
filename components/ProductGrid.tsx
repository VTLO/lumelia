/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

const categories = ['Tout', 'Colliers', 'Bagues', "Boucles d'oreilles"];

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  onProductClick: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, isLoading, onProductClick }) => {
  const [activeCategory, setActiveCategory] = useState('Tout');

  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];
    if (activeCategory === 'Tout') return products;
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory, products]);

  const bestSellers = useMemo(() => {
    if (!Array.isArray(products)) return [];
    return products.slice(0, 4); // Take first 4 as best sellers for now
  }, [products]);

  const safeFilteredProducts = Array.isArray(filteredProducts) ? filteredProducts : [];

  return (
    <section id="products" className="py-32 px-6 md:px-12 bg-[#F5F2EB]">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Best Sellers Section (Only on "Tout") */}
        {activeCategory === 'Tout' && !isLoading && bestSellers.length > 0 && (
          <div className="mb-32">
            <div className="flex flex-col items-center text-center mb-16 space-y-4">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#8C7E6A] font-bold">Incontournables</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#2C2A26]">Nos Best-Sellers</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {bestSellers.map(product => (
                <ProductCard key={`best-${product.id}`} product={product} onClick={onProductClick} />
              ))}
            </div>
          </div>
        )}

        {/* Header Area */}
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26]">La Boutique</h2>
          
          {/* Minimal Filter */}
          <div className="flex flex-wrap justify-center gap-8 pt-4 border-t border-[#D6D1C7]/50 w-full max-w-2xl">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[11px] uppercase tracking-[0.25em] font-medium pb-1 border-b transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'border-[#2C2A26] text-[#2C2A26]' 
                    : 'border-transparent text-[#A8A29E] hover:text-[#2C2A26]'
                }`}
              >
                {cat === "Boucles d'oreilles" ? "Boucles" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Large Grid or Empty State */}
        {isLoading ? (
          <div className="text-center py-24">
            <div className="inline-block w-8 h-8 border-2 border-[#2C2A26] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : safeFilteredProducts.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-xl font-serif text-[#5D5A53]">Notre nouvelle collection sera bientôt disponible.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
            {safeFilteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onClick={onProductClick} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
