import React from 'react';
import { Product } from '../types';

interface OffersProps {
  onAddToCart: (product: Product) => void;
}

export const Offers: React.FC<OffersProps> = ({ onAddToCart }) => {
  const offers: Product[] = [
    {
      id: 'offer-1',
      name: 'Agregado de Puestos',
      description: 'Adicionales para Tango Gestión',
      price: 40,
      category: 'gestion'
    },
    {
      id: 'offer-2',
      name: 'Módulos y Conjuntos',
      description: 'Expansión Tango Software',
      price: 40,
      category: 'gestion'
    },
    {
      id: 'offer-3',
      name: 'Actualización Sistemas',
      description: 'Sistemas Tango Vencidos',
      price: 40,
      category: 'gestion'
    },
    {
      id: 'offer-4',
      name: 'Estudios Contables',
      description: 'Pack especial para contadores',
      price: 50,
      category: 'contable'
    }
  ];

  // Alternating colors to match the reference style but using Indelt/Red palette variations
  const getColors = (index: number) => {
    const styles = [
      'bg-indelt-red', // Red
      'bg-orange-500', // Orange
      'bg-blue-500',   // Blue (reference uses blue)
      'bg-green-600'   // Green (reference uses green)
    ];
    return styles[index % styles.length];
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gray-500 uppercase tracking-widest text-sm font-bold mb-2">
            No dejes pasar esta oportunidad
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-blue-500">
            Aprovechá las ofertas de <span className="text-indelt-red">Diciembre</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer, index) => (
            <div key={offer.id} className="bg-white rounded shadow-lg overflow-hidden flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <div className={`${getColors(index)} text-white p-8 text-center flex flex-col items-center justify-center h-48`}>
                <span className="text-6xl font-bold">{offer.price}%</span>
                <span className="text-xl font-medium tracking-wide">AHORRO</span>
              </div>
              <div className="p-8 text-center flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-gray-600 font-bold text-xl uppercase mb-2">
                    {offer.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-6">
                    {offer.description}
                  </p>
                </div>
                <button 
                  onClick={() => onAddToCart(offer)}
                  className="w-full border-2 border-indelt-red text-indelt-red font-bold py-2 rounded hover:bg-indelt-red hover:text-white transition-colors"
                >
                  SOLICITAR AHORA
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};