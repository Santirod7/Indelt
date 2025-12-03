import React from 'react';
import { Lightbulb, PiggyBank, Settings } from 'lucide-react';

export const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <Lightbulb size={64} strokeWidth={1.5} />,
      title: "Hace tus ideas realidad",
      description: "Fomentamos la participación activa de nuestros clientes, escuchando sus ideas y sugerencias para implementarlas en Tango."
    },
    {
      icon: <PiggyBank size={64} strokeWidth={1.5} />,
      title: "Ahorrá tiempo y dinero",
      description: "Garantizamos un excelente tiempo de respuesta, brindando la mejor solución en el menor tiempo posible."
    },
    {
      icon: <Settings size={64} strokeWidth={1.5} />,
      title: "Automatiza tus procesos",
      description: "Desarrollamos soluciones específicas para cada cliente, integrado a Tango Software, potenciando sus funcionalidades."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-2">¿Por qué elegir Indelt?</h3>
          <h2 className="text-3xl md:text-4xl font-bold text-blue-500">
            Potenciá tu negocio con estos <span className="text-indelt-red">beneficios</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 text-center">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="mb-6 text-gray-800 hover:text-indelt-red transition-colors duration-300 transform hover:scale-110">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-4">{benefit.title}</h3>
              <p className="text-gray-500 leading-relaxed max-w-sm">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};