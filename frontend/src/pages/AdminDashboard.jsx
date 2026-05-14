import React, { useState, useEffect } from 'react';
import { userService } from '../services/api';
import { 
  Users, 
  UserPlus, 
  Search, 
  Edit, 
  Trash2, 
  ShieldCheck, 
  ShieldAlert,
  Loader2,
  X,
  CheckCircle,
  AlertTriangle,
  Key,
  Power,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ fullName: '', email: '', role: 'CLIENTE', password: '' });
  const [newPassword, setNewPassword] = useState('');
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await userService.getAll();
      setUsers(response.data);
    } catch (err) {
      console.error('Error fetching users', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ fullName: user.fullName, email: user.email, role: user.role, password: '' });
    } else {
      setEditingUser(null);
      setFormData({ fullName: '', email: '', role: 'CLIENTE', password: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await userService.update(editingUser.id, formData);
        showFeedback('Usuario actualizado con éxito', 'success');
      } else {
        await userService.create(formData);
        showFeedback('Usuario creado con éxito', 'success');
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (err) {
      showFeedback('Error al procesar la solicitud', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar permanentemente este usuario?')) {
      try {
        await userService.delete(id);
        showFeedback('Usuario eliminado permanentemente', 'success');
        fetchUsers();
      } catch (err) {
        showFeedback('Error al eliminar', 'error');
      }
    }
  };

  const handleToggleActive = async (user) => {
    try {
      const updatedUser = { ...user, active: !user.active };
      await userService.update(user.id, updatedUser);
      showFeedback(`Usuario ${updatedUser.active ? 'activado' : 'desactivado'}`, 'success');
      fetchUsers();
    } catch (err) {
      showFeedback('Error al cambiar estado', 'error');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      await userService.resetPassword(editingUser.id, newPassword);
      showFeedback('Contraseña restablecida con éxito', 'success');
      setIsResetModalOpen(false);
      setNewPassword('');
    } catch (err) {
      showFeedback('Error al restablecer contraseña', 'error');
    }
  };

  const showFeedback = (msg, type) => {
    setFeedback({ msg, type });
    setTimeout(() => setFeedback(null), 3000);
  };

  const filteredUsers = users.filter(u => 
    u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-bold text-secondary mb-2 flex items-center gap-3">
            <Users className="text-primary w-10 h-10" />
            Gestión de Usuarios
          </h1>
          <p className="text-slate-500 font-medium">Administra el personal y clientes del sistema.</p>
        </div>
        
        <button 
          onClick={() => handleOpenModal()}
          className="bg-primary text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-primary-600 transition-all shadow-lg shadow-primary/20 active:scale-95"
        >
          <UserPlus size={20} />
          Nuevo Usuario
        </button>
      </div>

      {/* Stats Quick Look */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Total Usuarios</p>
            <p className="text-2xl font-bold text-secondary">{users.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-orange-50 p-4 rounded-2xl text-orange-600">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Administradores</p>
            <p className="text-2xl font-bold text-secondary">{users.filter(u => u.role === 'ADMIN').length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-green-50 p-4 rounded-2xl text-green-600">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">Activos</p>
            <p className="text-2xl font-bold text-secondary">{users.filter(u => u.active).length}</p>
          </div>
        </div>
      </div>

      {/* Filter and Table */}
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 py-3 pl-12 pr-4 rounded-xl outline-none focus:border-primary transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-sm font-bold uppercase tracking-widest">
                <th className="px-6 py-4">Usuario</th>
                <th className="px-6 py-4">Rol</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan="4" className="py-20 text-center text-slate-400">
                    <Loader2 className="animate-spin mx-auto mb-4 w-10 h-10 text-primary" />
                    Cargando usuarios...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-20 text-center text-slate-400 font-medium">No se encontraron usuarios.</td>
                </tr>
              ) : filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                        {user.fullName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-secondary">{user.fullName}</p>
                        <p className="text-sm text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      user.role === 'ADMIN' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${user.active ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                      <span className="text-sm font-medium text-slate-600">{user.active ? 'Activo' : 'Inactivo'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleToggleActive(user)}
                        title={user.active ? "Desactivar" : "Activar"}
                        className={`p-2 rounded-lg transition-all ${
                          user.active ? 'text-green-500 hover:bg-green-50' : 'text-slate-400 hover:bg-slate-100'
                        }`}
                      >
                        <Power size={18} />
                      </button>
                      <button 
                        onClick={() => {
                          setEditingUser(user);
                          setIsResetModalOpen(true);
                        }}
                        title="Restablecer Contraseña"
                        className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-all"
                      >
                        <Key size={18} />
                      </button>
                      <button 
                        onClick={() => handleOpenModal(user)}
                        title="Editar"
                        className="p-2 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        title="Eliminar Permanente"
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-secondary/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-lg h-fit bg-white rounded-[2.5rem] shadow-2xl z-[110] overflow-hidden"
            >
              <div className="bg-slate-50 p-8 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-secondary">
                  {editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary ml-1">Nombre Completo</label>
                    <input 
                      type="text" required
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 py-3 px-4 rounded-xl outline-none focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary ml-1">Email</label>
                    <input 
                      type="email" required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 py-3 px-4 rounded-xl outline-none focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary ml-1">Rol</label>
                    <select 
                      value={formData.role}
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 py-3 px-4 rounded-xl outline-none focus:border-primary transition-all appearance-none font-medium"
                    >
                      <option value="CLIENTE">Cliente</option>
                      <option value="ADMIN">Administrador</option>
                    </select>
                  </div>
                  {!editingUser && (
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-secondary ml-1">Contraseña</label>
                      <input 
                        type="password" required
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 py-3 px-4 rounded-xl outline-none focus:border-primary transition-all"
                      />
                    </div>
                  )}
                </div>
                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600 transition-colors">Cancelar</button>
                  <button type="submit" className="flex-[2] bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-600 transition-all active:scale-95">
                    {editingUser ? 'Guardar Cambios' : 'Crear Usuario'}
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Modal Reset Password */}
      <AnimatePresence>
        {isResetModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsResetModalOpen(false)}
              className="fixed inset-0 bg-secondary/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 m-auto w-full max-w-md h-fit bg-white rounded-[2.5rem] shadow-2xl z-[110] overflow-hidden"
            >
              <div className="bg-orange-50 p-8 border-b border-orange-100 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-secondary flex items-center gap-2">
                  <Lock className="text-orange-500" />
                  Restablecer Contraseña
                </h3>
                <button onClick={() => setIsResetModalOpen(false)} className="p-2 hover:bg-orange-100 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleResetPassword} className="p-8 space-y-6">
                <p className="text-slate-500 text-sm">
                  Estás restableciendo la contraseña para <strong>{editingUser?.fullName}</strong>.
                </p>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary ml-1">Nueva Contraseña</label>
                  <input 
                    type="password" required minLength="6"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 py-3 px-4 rounded-xl outline-none focus:border-orange-500 transition-all"
                    placeholder="Mínimo 6 caracteres"
                  />
                </div>
                <div className="pt-4 flex gap-4">
                  <button type="button" onClick={() => setIsResetModalOpen(false)} className="flex-1 py-4 font-bold text-slate-400 hover:text-slate-600 transition-colors">Cancelar</button>
                  <button type="submit" className="flex-[2] bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-all active:scale-95">
                    Cambiar Contraseña
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Feedback Notification */}
      <AnimatePresence>
        {feedback && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }}
            className={`fixed bottom-10 left-1/2 -translate-x-1/2 px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 z-[200] ${
              feedback.type === 'success' ? 'bg-secondary text-white' : 'bg-red-500 text-white'
            }`}
          >
            {feedback.type === 'success' ? <CheckCircle size={20} /> : <ShieldAlert size={20} />}
            <span className="font-bold">{feedback.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
