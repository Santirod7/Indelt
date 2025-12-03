import React from 'react';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="p-6 border-b flex justify-between items-center bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <ShoppingBag className="text-indelt-red" />
              Tu Carrito
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-red-500 transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-grow overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                <ShoppingBag size={64} strokeWidth={1} />
                <p>Tu carrito está vacío</p>
                <button onClick={onClose} className="text-indelt-red font-bold hover:underline">
                  Ver ofertas
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0">
                    <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-indelt-red font-bold text-xs">
                      {item.category.toUpperCase()}
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-gray-800">{item.name}</h4>
                      <p className="text-xs text-gray-500 mb-2">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Cant: {item.quantity}</span>
                        <span className="font-bold text-indelt-red">{item.price}% OFF</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-gray-400 hover:text-red-500 self-start p-1"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t bg-gray-50">
              <div className="flex justify-between items-center mb-4 text-lg font-bold text-gray-800">
                <span>Total Items</span>
                <span>{items.reduce((acc, i) => acc + i.quantity, 0)}</span>
              </div>
              <p className="text-xs text-gray-500 mb-4 text-center">
                * Los descuentos se aplicarán al finalizar la compra con un asesor.
              </p>
              <button className="w-full bg-indelt-red text-white font-bold py-3 rounded shadow-lg hover:bg-red-700 transition-colors">
                SOLICITAR PRESUPUESTO
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};