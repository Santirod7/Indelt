import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md relative z-10 overflow-hidden animate-fade-in-up">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>

        {/* Logo in Header */}
        <div className="bg-gray-50 p-6 text-center border-b">
          <h2 className="text-3xl font-bold text-indelt-red logo-font tracking-tighter lowercase">indelt</h2>
          <p className="text-gray-500 text-sm mt-1">Portal de Clientes</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            className={`flex-1 py-4 font-bold text-sm uppercase tracking-wide transition-colors ${
              activeTab === 'login' 
                ? 'text-indelt-red border-b-2 border-indelt-red bg-white' 
                : 'text-gray-500 bg-gray-50 hover:bg-gray-100'
            }`}
            onClick={() => setActiveTab('login')}
          >
            Iniciar Sesión
          </button>
          <button
            className={`flex-1 py-4 font-bold text-sm uppercase tracking-wide transition-colors ${
              activeTab === 'register' 
                ? 'text-indelt-red border-b-2 border-indelt-red bg-white' 
                : 'text-gray-500 bg-gray-50 hover:bg-gray-100'
            }`}
            onClick={() => setActiveTab('register')}
          >
            Registrarse
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {activeTab === 'login' ? (
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Email / Usuario</label>
                <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
                <input type="password" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" />
              </div>
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center text-gray-600">
                  <input type="checkbox" className="mr-2" /> Recordarme
                </label>
                <a href="#" className="text-indelt-red hover:underline">¿Olvidaste tu clave?</a>
              </div>
              <button type="button" className="w-full bg-indelt-red text-white font-bold py-3 rounded hover:bg-red-800 transition-colors">
                INGRESAR
              </button>
            </form>
          ) : (
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
                  <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" />
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">Apellido</label>
                  <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Empresa</label>
                <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                <input type="email" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
                <input type="password" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" />
              </div>
              <button type="button" className="w-full bg-gray-800 text-white font-bold py-3 rounded hover:bg-gray-900 transition-colors">
                CREAR CUENTA
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};