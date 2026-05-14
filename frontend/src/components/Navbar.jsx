import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, User, LogOut, LayoutDashboard, UtensilsCrossed, Users } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between shadow-sm">
      <Link to="/" className="flex items-center gap-2 group">
        <div className="bg-primary p-2 rounded-lg group-hover:rotate-12 transition-transform">
          <UtensilsCrossed className="text-white w-6 h-6" />
        </div>
        <span className="text-2xl font-bold text-secondary tracking-tight">Rest<span className="text-primary">App</span></span>
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="text-secondary-dark font-medium hover:text-primary transition-colors">Menú</Link>
        <Link to="/mis-pedidos" className="text-secondary-dark font-medium hover:text-primary transition-colors">Mis Pedidos</Link>
        <Link to="/admin" className="text-secondary-dark font-medium hover:text-primary transition-colors flex items-center gap-2">
          <Users size={18} />
          Usuarios
        </Link>
        
        <div className="h-6 w-px bg-slate-200"></div>

        {user ? (
          <div className="flex items-center gap-4">
            {user?.role === 'ADMIN' && (
              <Link 
                to="/admin" 
                className="flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-secondary-dark transition-all shadow-md"
              >
                <LayoutDashboard size={16} />
                Panel Admin
              </Link>
            )}
            
            <div className="relative group">
              <button className="flex items-center gap-2 bg-slate-100 p-2 rounded-full hover:bg-slate-200 transition-colors">
                <div className="bg-primary/20 p-1.5 rounded-full">
                  <User className="text-primary w-5 h-5" />
                </div>
                <span className="font-semibold text-secondary-dark pr-2 hidden sm:inline">{user.fullName}</span>
              </button>
              
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right group-hover:scale-100 scale-95 z-50">
                <div className="p-2">
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <LogOut size={18} />
                    <span className="font-medium">Cerrar Sesión</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Link 
            to="/login" 
            className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-primary-600 transition-all shadow-lg shadow-primary/20 active:scale-95"
          >
            Iniciar Sesión
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
