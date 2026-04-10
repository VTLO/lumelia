/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import Studio from './components/Studio';
import Certifications from './components/Certifications';
import Assistant from './components/Assistant';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import DNA from './components/DNA';
import ServiceClient from './components/ServiceClient';
import ShopTheLook from './components/ShopTheLook';
import Reassurance from './components/Reassurance';
import AdminDashboard from './components/AdminDashboard';
import { Product, ViewState, ViewType } from './types';
import { db, handleFirestoreError, OperationType } from './src/firebase';
import { collection, onSnapshot, query } from 'firebase/firestore';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [view, setView] = useState<ViewState>({ type: 'home' });
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const path = 'products';
    const q = query(collection(db, path));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const productsData: Product[] = [];
      querySnapshot.forEach((doc) => {
        productsData.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(productsData);
      setIsLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Handle navigation (clicks on Navbar or Footer links)
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: ViewType | string) => {
    e.preventDefault();
    
    if (target === 'home' || target === 'top') {
      setView({ type: 'home' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target === 'products') {
      setView({ type: 'home' });
      setTimeout(() => scrollToSection('products'), 100);
    } else if (target === 'dna') {
      setView({ type: 'dna' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target === 'service-client') {
      setView({ type: 'service-client' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target === 'admin') {
      setView({ type: 'admin' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Handle anchor links on home page
      if (view.type !== 'home') {
        setView({ type: 'home' });
        setTimeout(() => scrollToSection(target), 100);
      } else {
        scrollToSection(target);
      }
    }
  };

  const scrollToSection = (targetId: string) => {
    if (!targetId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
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

      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore SecurityError in restricted environments
      }
    }
  };

  const addToCart = (product: Product) => {
    setCartItems([...cartItems, product]);
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    const newItems = [...cartItems];
    newItems.splice(index, 1);
    setCartItems(newItems);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#F5F2EB] font-sans text-[#2C2A26] selection:bg-[#D6D1C7] selection:text-[#2C2A26]">
        {view.type !== 'checkout' && (
          <Navbar 
              onNavClick={handleNavClick} 
              cartCount={cartItems.length}
              onOpenCart={() => setIsCartOpen(true)}
          />
        )}
        
        <main>
          {view.type === 'home' && (
            <>
              <Hero />
              <ProductGrid 
                products={products}
                isLoading={isLoading}
                onProductClick={(p) => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setView({ type: 'product', product: p });
              }} />
              <ShopTheLook />
              <Reassurance />
              <About />
              <Studio />
              <Certifications />
            </>
          )}

          {view.type === 'product' && (
            <ProductDetail 
              product={view.product} 
              onBack={() => {
                setView({ type: 'home' });
                setTimeout(() => scrollToSection('products'), 50);
              }}
              onAddToCart={addToCart}
            />
          )}

          {view.type === 'dna' && <DNA />}
          
          {view.type === 'service-client' && <ServiceClient />}

          {view.type === 'admin' && <AdminDashboard />}

          {view.type === 'checkout' && (
              <Checkout 
                  items={cartItems}
                  onBack={() => setView({ type: 'home' })}
              />
          )}
        </main>

        {view.type !== 'checkout' && <Footer onLinkClick={handleNavClick} />}
        
        <Assistant products={products} />
        
        <CartDrawer 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onRemoveItem={removeFromCart}
          onCheckout={() => {
              setIsCartOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setView({ type: 'checkout' });
          }}
        />
      </div>
    </ErrorBoundary>
  );
}

export default App;
