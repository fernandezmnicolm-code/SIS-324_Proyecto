import React from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle2, ChevronRight, MapPin } from 'lucide-react';

const myOrders = [
  { id: 'ORD-7721', date: '14 May, 2026', total: 65.00, status: 'Listo', items: ['Lomo Saltado', 'Chicha Morada'] },
  { id: 'ORD-7718', date: '12 May, 2026', total: 30.00, status: 'Entregado', items: ['Ají de Gallina'] },
  { id: 'ORD-7705', date: '10 May, 2026', total: 43.00, status: 'Entregado', items: ['Ceviche Clásico', 'Pisco Sour'] },
];

const statusColors = {
  'En Preparación': 'bg-blue-100 text-blue-600',
  'Listo': 'bg-green-100 text-green-600',
  'Entregado': 'bg-slate-100 text-slate-500',
};

const Orders = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-primary/10 p-4 rounded-3xl">
          <Package className="text-primary w-8 h-8" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-secondary">Mis Pedidos</h1>
          <p className="text-slate-500 font-medium">Historial y seguimiento de tus antojos.</p>
        </div>
      </div>

      <div className="space-y-6">
        {myOrders.map((order, idx) => (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={order.id}
            className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group cursor-pointer"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className={`p-4 rounded-2xl ${statusColors[order.status]}`}>
                  {order.status === 'Entregado' ? <CheckCircle2 size={24} /> : <Clock size={24} className="animate-pulse" />}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-bold text-secondary">{order.id}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-slate-400 font-medium text-sm flex items-center gap-2">
                    {order.date} • {order.items.join(', ')}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between md:justify-end gap-8">
                <div className="text-right">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Total</p>
                  <p className="text-2xl font-bold text-secondary">${order.total.toFixed(2)}</p>
                </div>
                <div className="p-2 bg-slate-50 rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-all">
                  <ChevronRight />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 bg-slate-100/50 rounded-[2.5rem] p-10 border border-slate-200/50 text-center">
        <MapPin className="mx-auto text-slate-300 mb-4" size={48} />
        <h4 className="text-xl font-bold text-secondary mb-2">¿Buscas algo más?</h4>
        <p className="text-slate-500 mb-6">Visita nuestro local principal o pide delivery ahora mismo.</p>
        <button className="bg-white text-secondary px-8 py-3 rounded-xl font-bold border border-slate-200 hover:border-primary hover:text-primary transition-all">
          Encuéntranos
        </button>
      </div>
    </div>
  );
};

export default Orders;
