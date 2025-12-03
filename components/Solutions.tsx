import React from 'react';

export const Solutions: React.FC = () => {
  const solutions = [
    {
      title: "Tango Gestión",
      subtitle: "gestión",
      desc: "Es el software estrella de Tango Software, que te permite gestionar en forma eficiente todas las áreas de tu empresa desde una sola plataforma.",
      color: "bg-blue-400"
    },
    {
      title: "Tango Estudios",
      subtitle: "estudios contables",
      desc: "Es un software que facilita y potencia el trabajo de los contadores y los estudios contables. Podés gestionar sueldos, contabilidad e IVA.",
      color: "bg-orange-400"
    },
    {
      title: "Tango POS",
      subtitle: "punto de venta",
      desc: "Es el producto ideal para comercios minoristas, que te permite gestionar las ventas, el stock, la facturación y la tesorería de forma ágil.",
      color: "bg-blue-500"
    },
    {
      title: "Tango Restó",
      subtitle: "restó",
      desc: "Es un software gastronómico que se adapta desde restaurantes, bares, pizzerías, hasta fast food, delivery y franquicias.",
      color: "bg-indelt-red"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-blue-400">
            Una solución para cada <span className="text-indelt-red">necesidad</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((sol, index) => (
            <div key={index} className="flex flex-col h-full group">
              {/* Colored Box */}
              <div className={`${sol.color} aspect-square flex flex-col items-center justify-center p-6 text-white text-center transition-transform duration-300 group-hover:scale-105`}>
                <h3 className="text-4xl font-black mb-2 logo-font tracking-tighter">TANGO</h3>
                <p className="text-2xl font-light">{sol.subtitle}</p>
              </div>
              
              {/* Description */}
              <div className="pt-8 px-4 text-center">
                <h4 className="text-gray-700 font-bold text-lg mb-4">{sol.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {sol.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};