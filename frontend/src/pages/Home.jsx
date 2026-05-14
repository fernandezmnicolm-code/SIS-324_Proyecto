import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Plus, Minus, Search, Filter } from 'lucide-react';

const categories = ['Todos', 'Entradas', 'Segundos', 'Bebidas', 'Postres'];

const dishes = [
  { id: 1, name: 'Lomo Saltado', category: 'Segundos', price: 35, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format' },
  { id: 2, name: 'Ceviche Clásico', category: 'Entradas', price: 28, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format' },
  { id: 3, name: 'Ají de Gallina', category: 'Segundos', price: 30, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&auto=format' },
  { id: 4, name: 'Pisco Sour', category: 'Bebidas', price: 15, image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&auto=format' },
  { id: 5, name: 'Tequeños', category: 'Entradas', price: 20, image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=500&auto=format' },
  { id: 6, name: 'Chicha Morada', category: 'Bebidas', price: 8, image: 'https://images.unsplash.com/photo-1525385133336-24c816dec85c?w=500&auto=format' },
];

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredDishes = activeCategory === 'Todos' 
    ? dishes 
    : dishes.filter(d => d.category === activeCategory);

  const addToCart = (dish) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === dish.id);
      if (existing) {
        return prev.map(item => item.id === dish.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...dish, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 relative">
      {/* Hero Section */}
      <div className="bg-secondary rounded-3xl p-12 mb-12 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-5xl font-bold text-white mb-4">Sabor que Inspira,<br/><span className="text-primary">Calidad que Perdura</span></h1>
          <p className="text-slate-300 text-lg mb-8">Disfruta de la mejor experiencia gastronómica desde la comodidad de tu mesa o en casa.</p>
          <div className="flex gap-4">
            <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-600 transition-all shadow-lg shadow-primary/20">Ver Ofertas</button>
            <button className="bg-white/10 text-white border border-white/20 px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition-all backdrop-blur-md">Reservar Mesa</button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
           <img 
             src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&auto=format" 
             alt="Restaurante" 
             className="w-full h-full object-cover opacity-50"
             style={{ maskImage: 'linear-gradient(to left, black, transparent)' }}
           />
        </div>
      </div>

      {/* Menu Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-secondary">Nuestra Carta</h2>
          <p className="text-slate-500">Explora nuestros platos estrella preparados con pasión</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-3 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
            <Search className="text-slate-400 w-5 h-5" />
            <input type="text" placeholder="Buscar plato..." className="outline-none bg-transparent" />
          </div>
          <button className="bg-white border border-slate-200 p-2.5 rounded-xl hover:bg-slate-50">
            <Filter className="text-secondary w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-4 hidden-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full font-semibold transition-all whitespace-nowrap ${
              activeCategory === cat 
                ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105' 
                : 'bg-white text-secondary-dark border border-slate-200 hover:border-primary hover:text-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <AnimatePresence mode='popLayout'>
          {filteredDishes.map(dish => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={dish.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-slate-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold text-secondary shadow-sm">
                  ${dish.price.toFixed(2)}
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">{dish.category}</span>
                <h3 className="text-xl font-bold text-secondary mb-4 group-hover:text-primary transition-colors">{dish.name}</h3>
                <button 
                  onClick={() => addToCart(dish)}
                  className="w-full bg-slate-100 text-secondary-dark font-bold py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all active:scale-95"
                >
                  <Plus size={20} />
                  Añadir al Carrito
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-secondary/40 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-secondary flex items-center gap-3">
                  <ShoppingCart className="text-primary" />
                  Tu Pedido
                </h3>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <Plus className="rotate-45" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto hidden-scrollbar pr-2">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400">
                    <UtensilsCrossed size={64} className="mb-4 opacity-20" />
                    <p className="text-lg font-medium">Carrito vacío</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-4 items-center">
                        <img src={item.image} alt={item.name} className="w-20 h-20 rounded-2xl object-cover" />
                        <div className="flex-grow">
                          <h4 className="font-bold text-secondary">{item.name}</h4>
                          <p className="text-primary font-bold">${item.price.toFixed(2)}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <button onClick={() => updateQty(item.id, -1)} className="p-1 bg-slate-100 rounded-lg hover:bg-slate-200">
                              <Minus size={14} />
                            </button>
                            <span className="font-bold w-6 text-center">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, 1)} className="p-1 bg-slate-100 rounded-lg hover:bg-slate-200">
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-8 mt-8 border-t border-slate-100">
                <div className="flex justify-between text-2xl font-bold text-secondary mb-6">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:bg-primary-600 transition-all shadow-xl shadow-primary/20 active:scale-95">
                  Confirmar Pedido
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
