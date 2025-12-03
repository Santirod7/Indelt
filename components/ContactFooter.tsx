import React from 'react';
import { MapPin, Phone, Mail, Linkedin, Facebook, Instagram, Youtube } from 'lucide-react';

export const ContactFooter: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white pt-20 pb-10" id="contact-form">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 mb-16">
          
          {/* Form Section */}
          <div>
            <div className="bg-white p-8 rounded shadow-lg text-gray-800">
                <h3 className="text-2xl font-bold text-gray-700 mb-6 border-b pb-2">Envianos tu consulta</h3>
                <form className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Nombre</label>
                    <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" placeholder="Tu nombre" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Email</label>
                    <input type="email" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" placeholder="tucorreo@empresa.com" />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Mensaje</label>
                    <textarea rows={4} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-indelt-red" placeholder="¿En qué podemos ayudarte?"></textarea>
                </div>
                <button className="w-full bg-blue-500 text-white font-bold py-3 rounded hover:bg-blue-600 transition-colors uppercase tracking-wide">
                    Enviar Consulta
                </button>
                </form>
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-4 border-l-4 border-indelt-red pl-3 uppercase">¿Alguna Pregunta?</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Nuestro equipo estará encantado de responder a tus preguntas sobre requerimientos Técnicos o Funcionales.
                Si todavía no contás con Tango gestión y demás desarrollos y deseas adquirirlo, estamos dispuestos para ayudarte.
              </p>
              <p className="text-gray-400 text-sm">Horario: Lunes a Viernes de 9:00 a 18:00 Horas.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 border-l-4 border-indelt-red pl-3 uppercase">Contáctanos</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <MapPin className="text-indelt-red mt-1 shrink-0" size={20} />
                  <span>San Martín 123, San Miguel de Tucumán<br/>Tucumán, Argentina</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-indelt-red shrink-0" size={20} />
                  <span>(0381) 430-1122</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-indelt-red shrink-0" size={20} />
                  <span>ventas@indelt.com.ar</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 border-l-4 border-indelt-red pl-3 uppercase">Seguinos</h3>
              <div className="flex gap-4">
                <a href="#" className="bg-blue-600 p-2 rounded-full hover:bg-blue-700 transition"><Linkedin size={20} /></a>
                <a href="#" className="bg-blue-800 p-2 rounded-full hover:bg-blue-900 transition"><Facebook size={20} /></a>
                <a href="#" className="bg-pink-600 p-2 rounded-full hover:bg-pink-700 transition"><Instagram size={20} /></a>
                <a href="#" className="bg-red-600 p-2 rounded-full hover:bg-red-700 transition"><Youtube size={20} /></a>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Indelt - Informática del Tucumán. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};