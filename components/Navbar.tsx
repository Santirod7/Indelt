import React, { useState } from 'react';
import { Phone, Mail, User, ShoppingCart, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenAuth: () => void;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenAuth, onOpenCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full shadow-md sticky top-0 z-50 bg-white">
      {/* Top Bar - Contact Info */}
      <div className="bg-gray-100 border-b border-gray-200 py-2 text-sm text-gray-600 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center gap-2">
              <Phone size={14} className="text-indelt-red" /> 
              (0381) 430-1122
            </span>
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-indelt-red" /> 
              info@indelt.com.ar
            </span>
          </div>
          <div className="flex space-x-6">
            <button onClick={onOpenAuth} className="flex items-center gap-2 hover:text-indelt-red transition-colors">
              <User size={14} /> Clientes
            </button>
            <a href="#soporte" className="hover:text-indelt-red transition-colors">Soporte</a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo - Creating the Indelt text logo look */}
        <div className="flex items-center">
          <div className="text-4xl md:text-5xl font-extrabold tracking-tighter text-indelt-red logo-font lowercase select-none">
            indelt
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <a href="#" className="hover:text-indelt-red transition-colors">Inicio</a>
          <a href="#tango" className="hover:text-indelt-red transition-colors">Tango</a>
          <a href="#desarrollos" className="hover:text-indelt-red transition-colors">Desarrollos</a>
          <a href="#faq" className="hover:text-indelt-red transition-colors">FAQ</a>
          
          <button 
            onClick={onOpenCart} 
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ShoppingCart size={24} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-indelt-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button className="bg-indelt-red text-white px-6 py-2 rounded font-bold hover:bg-indelt-dark transition-colors shadow-lg shadow-red-200">
            ¡Contactanos ya!
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
            <button 
            onClick={onOpenCart} 
            className="relative p-2"
          >
            <ShoppingCart size={24} className="text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-indelt-red text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-700">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 flex flex-col gap-4 shadow-lg">
          <a href="#" className="block py-2 text-gray-700 font-medium">Inicio</a>
          <a href="#tango" className="block py-2 text-gray-700 font-medium">Tango</a>
          <a href="#desarrollos" className="block py-2 text-gray-700 font-medium">Desarrollos</a>
          <a href="#faq" className="block py-2 text-gray-700 font-medium">FAQ</a>
          <button onClick={onOpenAuth} className="text-left block py-2 text-gray-700 font-medium">
            Acceso Clientes
          </button>
          <button className="bg-indelt-red text-white w-full py-3 rounded font-bold mt-2">
            ¡Contactanos ya!
          </button>
        </div>
      )}
    </header>
  );
};