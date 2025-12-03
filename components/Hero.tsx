import React from 'react';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onContactClick }) => {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: 'url("https://picsum.photos/id/3/1920/1080")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent z-10"></div>

      <div className="container mx-auto px-4 h-full relative z-20 flex items-center">
        <div className="max-w-2xl text-white">
            <div className="mb-4 inline-block bg-indelt-red px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm">
                Distribuidor Oficial
            </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Expertos en brindar soporte para tu <span className="text-red-400">Tango Software</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 font-light">
            En Indelt transformamos tus procesos empresariales con soluciones innovadoras y un servicio de calidad premium en Tucumán y el norte argentino.
          </p>
          <button 
            onClick={onContactClick}
            className="bg-white text-indelt-red px-8 py-4 rounded font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            ¡COMUNICATE AHORA!
          </button>
        </div>

        {/* Floating Badges (Desktop only) */}
        <div className="hidden lg:flex absolute right-10 bottom-20 gap-4">
            <div className="bg-white/90 backdrop-blur text-gray-800 p-6 rounded shadow-xl max-w-xs">
                <p className="text-indelt-red font-bold text-2xl">2023</p>
                <p className="font-bold text-sm uppercase">Mejor Servicio</p>
                <p className="text-xs text-gray-500 mt-2">Premio a la excelencia en soporte técnico regional.</p>
            </div>
            <div className="bg-white/90 backdrop-blur text-gray-800 p-6 rounded shadow-xl max-w-xs">
                <p className="text-indelt-red font-bold text-2xl">2024</p>
                <p className="font-bold text-sm uppercase">Premio Plata</p>
                <p className="text-xs text-gray-500 mt-2">Reconocimiento por volumen de ventas y satisfacción.</p>
            </div>
        </div>
      </div>
    </section>
  );
};