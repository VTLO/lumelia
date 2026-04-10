import React, { useState, useEffect } from 'react';
import { db, auth, handleFirestoreError, OperationType } from '../src/firebase';
import { collection, onSnapshot, doc, updateDoc, deleteDoc, addDoc, getDocs } from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User } from 'firebase/auth';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const AdminDashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    tagline: '',
    description: '',
    longDescription: '',
    price: 0,
    category: 'Colliers',
    imageUrl: '',
    features: []
  });
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!user) return;

    const productsUnsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
      setProducts(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'products'));

    const ordersUnsubscribe = onSnapshot(collection(db, 'orders'), (snapshot) => {
      setOrders(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'orders'));

    return () => {
      productsUnsubscribe();
      ordersUnsubscribe();
    };
  }, [user]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  if (isAuthLoading) return <div className="pt-32 text-center text-[#8C7E6A] uppercase tracking-widest text-xs">Chargement...</div>;

  if (!user) {
    return (
      <div className="pt-32 min-h-screen bg-[#F5F2EB] flex flex-col items-center justify-center px-6">
        <div className="text-center max-w-md space-y-8">
          <h1 className="text-4xl font-serif text-[#2C2A26]">Accès Restreint</h1>
          <p className="text-[#8C7E6A] leading-relaxed">Veuillez vous connecter avec votre compte administrateur pour accéder à la gestion des données.</p>
          <button 
            onClick={handleLogin}
            className="w-full py-4 bg-[#2C2A26] text-[#F5F2EB] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#433E38] transition-all"
          >
            Se connecter avec Google
          </button>
        </div>
      </div>
    );
  }

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    try {
      const { id, ...data } = editingProduct;
      await updateDoc(doc(db, 'products', id), data);
      setEditingProduct(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `products/${editingProduct.id}`);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `products/${id}`);
    }
  };

  const handleDeleteAllProducts = async () => {
    if (!window.confirm('ATTENTION : Êtes-vous sûr de vouloir supprimer TOUS les produits ? Cette action est irréversible.')) return;
    try {
      const querySnapshot = await getDocs(collection(db, 'products'));
      const deletePromises = querySnapshot.docs.map(d => deleteDoc(doc(db, 'products', d.id)));
      await Promise.all(deletePromises);
      alert('Tous les produits ont été supprimés.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, 'products/all');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productData = {
        ...newProduct,
        id: newProduct.name?.toLowerCase().replace(/\s+/g, '-') || Date.now().toString(),
        features: typeof newProduct.features === 'string' 
          ? (newProduct.features as string).split(',').map(f => f.trim()) 
          : newProduct.features
      };
      await addDoc(collection(db, 'products'), productData);
      setIsAddingProduct(false);
      setNewProduct({
        name: '',
        tagline: '',
        description: '',
        longDescription: '',
        price: 0,
        category: 'Colliers',
        imageUrl: '',
        features: []
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'products');
    }
  };

  const exportToJSON = (data: any[], filename: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportToShopifyCSV = (data: Product[]) => {
    const headers = [
      'Handle', 'Title', 'Body (HTML)', 'Vendor', 'Type', 'Tags', 'Published', 
      'Option1 Name', 'Option1 Value', 'Variant Price', 'Variant Requires Shipping', 
      'Variant Taxable', 'Image Src', 'Status'
    ];

    const rows = data.map(p => [
      p.id,
      p.name,
      p.longDescription || p.description,
      'LUMELIA',
      p.category,
      p.features.join(','),
      'TRUE',
      'Title',
      'Default Title',
      p.price,
      'TRUE',
      'FALSE',
      p.imageUrl,
      'active'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shopify-import-lumelia.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-24 min-h-screen bg-[#F5F2EB] px-6 md:px-12 pb-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-serif text-[#2C2A26] mb-2">Tableau de Bord Admin</h1>
            <p className="text-[#8C7E6A] text-sm uppercase tracking-widest">Gestion de la base de données Lumelia</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => setIsAddingProduct(true)}
              className="px-6 py-3 bg-[#2C2A26] text-[#F5F2EB] text-[10px] font-bold uppercase tracking-widest hover:bg-[#433E38] transition-all rounded-full shadow-lg"
            >
              + Ajouter un Produit
            </button>
            <button 
              onClick={handleDeleteAllProducts}
              className="px-6 py-3 border border-red-400 text-red-500 text-[10px] font-bold uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all rounded-full"
            >
              Supprimer Tout
            </button>
            <button 
              onClick={() => exportToJSON(products, 'lumelia-products')}
              className="px-6 py-3 border border-[#2C2A26] text-[#2C2A26] text-[10px] font-bold uppercase tracking-widest hover:bg-[#2C2A26] hover:text-[#F5F2EB] transition-all rounded-full"
            >
              JSON
            </button>
            <button 
              onClick={() => exportToShopifyCSV(products)}
              className="px-6 py-3 bg-[#95BF47] text-white text-[10px] font-bold uppercase tracking-widest hover:bg-[#7A9D3A] transition-all rounded-full shadow-md"
            >
              Export Shopify (CSV)
            </button>
            <button 
              onClick={() => exportToJSON(orders, 'lumelia-orders')}
              className="px-6 py-3 border border-[#2C2A26] text-[#2C2A26] text-[10px] font-bold uppercase tracking-widest hover:bg-[#2C2A26] hover:text-[#F5F2EB] transition-all rounded-full"
            >
              Commandes
            </button>
          </div>
        </div>

        <div className="flex gap-8 border-b border-[#D6D1C7] mb-12">
          <button 
            onClick={() => setActiveTab('products')}
            className={`pb-4 text-xs font-bold uppercase tracking-[0.2em] transition-all ${activeTab === 'products' ? 'text-[#2C2A26] border-b-2 border-[#2C2A26]' : 'text-[#A8A29E]'}`}
          >
            Produits ({products.length})
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`pb-4 text-xs font-bold uppercase tracking-[0.2em] transition-all ${activeTab === 'orders' ? 'text-[#2C2A26] border-b-2 border-[#2C2A26]' : 'text-[#A8A29E]'}`}
          >
            Commandes ({orders.length})
          </button>
        </div>

        {activeTab === 'products' && (
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#EBE7DE] overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-widest text-[#8C7E6A] border-b border-[#F5F2EB]">
                    <th className="pb-4 font-bold">Image</th>
                    <th className="pb-4 font-bold">Nom</th>
                    <th className="pb-4 font-bold">Catégorie</th>
                    <th className="pb-4 font-bold">Prix</th>
                    <th className="pb-4 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-[#2C2A26]">
                  {products.map(product => (
                    <tr key={product.id} className="border-b border-[#F5F2EB] last:border-0">
                      <td className="py-4">
                        <img src={product.imageUrl} alt="" className="w-12 h-12 object-cover rounded-lg" />
                      </td>
                      <td className="py-4 font-medium">{product.name}</td>
                      <td className="py-4 text-[#8C7E6A]">{product.category}</td>
                      <td className="py-4">{product.price}€</td>
                      <td className="py-4 text-right">
                        <button 
                          onClick={() => setEditingProduct(product)}
                          className="text-[#8C7E6A] hover:text-[#2C2A26] mr-4 transition-colors"
                        >
                          Modifier
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product.id)}
                          className="text-red-400 hover:text-red-600 transition-colors"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#EBE7DE] overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-widest text-[#8C7E6A] border-b border-[#F5F2EB]">
                    <th className="pb-4 font-bold">Date</th>
                    <th className="pb-4 font-bold">Client</th>
                    <th className="pb-4 font-bold">Articles</th>
                    <th className="pb-4 font-bold">Total</th>
                    <th className="pb-4 font-bold">Statut</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-[#2C2A26]">
                  {orders.map(order => (
                    <tr key={order.id} className="border-b border-[#F5F2EB] last:border-0">
                      <td className="py-4 text-[#8C7E6A]">
                        {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="py-4">
                        <div className="font-medium">{order.customer?.firstName} {order.customer?.lastName}</div>
                        <div className="text-[10px] text-[#8C7E6A]">{order.customer?.email}</div>
                      </td>
                      <td className="py-4">{order.items?.length || 0} articles</td>
                      <td className="py-4 font-medium">{order.total}€</td>
                      <td className="py-4">
                        <span className="px-3 py-1 bg-[#F5F2EB] text-[#8C7E6A] text-[10px] font-bold uppercase tracking-widest rounded-full">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Edit Product Modal */}
        <AnimatePresence>
          {editingProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setEditingProduct(null)}
                className="absolute inset-0 bg-[#2C2A26]/40 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-[#F5F2EB] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="p-8 border-b border-[#D6D1C7] flex justify-between items-center">
                  <h2 className="text-2xl font-serif text-[#2C2A26]">Modifier Produit</h2>
                  <button onClick={() => setEditingProduct(null)} className="text-[#2C2A26]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <form onSubmit={handleUpdateProduct} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Nom</label>
                      <input 
                        type="text" 
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                        className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Prix (€)</label>
                      <input 
                        type="number" 
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                        className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Description Courte</label>
                    <textarea 
                      value={editingProduct.description}
                      onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                      className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26] h-24"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Image URL</label>
                    <input 
                      type="text" 
                      value={editingProduct.imageUrl}
                      onChange={(e) => setEditingProduct({...editingProduct, imageUrl: e.target.value})}
                      className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-[#2C2A26] text-[#F5F2EB] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#433E38] transition-all"
                  >
                    Enregistrer les modifications
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Add Product Modal */}
        <AnimatePresence>
          {isAddingProduct && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsAddingProduct(false)}
                className="absolute inset-0 bg-[#2C2A26]/40 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-[#F5F2EB] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="p-8 border-b border-[#D6D1C7] flex justify-between items-center">
                  <h2 className="text-2xl font-serif text-[#2C2A26]">Ajouter un Produit</h2>
                  <button onClick={() => setIsAddingProduct(false)} className="text-[#2C2A26]">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <form onSubmit={handleAddProduct} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Nom</label>
                      <input 
                        type="text" 
                        required
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Prix (€)</label>
                      <input 
                        type="number" 
                        required
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({...newProduct, price: Number(e.target.value)})}
                        className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Slogan (Tagline)</label>
                      <input 
                        type="text" 
                        required
                        value={newProduct.tagline}
                        onChange={(e) => setNewProduct({...newProduct, tagline: e.target.value})}
                        className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Catégorie</label>
                      <select 
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({...newProduct, category: e.target.value as any})}
                        className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                      >
                        <option value="Colliers">Colliers</option>
                        <option value="Bagues">Bagues</option>
                        <option value="Bracelets">Bracelets</option>
                        <option value="Boucles d'oreilles">Boucles d'oreilles</option>
                        <option value="Accessoires">Accessoires</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Description Courte</label>
                    <textarea 
                      required
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26] h-20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Description Longue</label>
                    <textarea 
                      value={newProduct.longDescription}
                      onChange={(e) => setNewProduct({...newProduct, longDescription: e.target.value})}
                      className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26] h-32"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Image URL</label>
                    <input 
                      type="text" 
                      required
                      value={newProduct.imageUrl}
                      onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value})}
                      className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#8C7E6A]">Caractéristiques (séparées par des virgules)</label>
                    <input 
                      type="text" 
                      placeholder="Acier 316L, Waterproof, Hypoallergénique"
                      value={Array.isArray(newProduct.features) ? newProduct.features.join(', ') : newProduct.features}
                      onChange={(e) => setNewProduct({...newProduct, features: e.target.value as any})}
                      className="w-full bg-white border border-[#D6D1C7] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#2C2A26]"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-[#2C2A26] text-[#F5F2EB] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#433E38] transition-all"
                  >
                    Créer le produit
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminDashboard;
