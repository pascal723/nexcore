"use client";

import Image from 'next/image';

export const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 bg-linear-to-b from-blue-50 to-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Columna de Texto */}
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter mb-6 leading-tight">
              Construye el futuro con <span className="text-blue-600">Nexcore</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl">
              La plataforma definitiva para escalar tu negocio digital con la velocidad de Next.js 15 y la elegancia de Tailwind v4.
            </p>
            <div className="flex flex-col sm:row justify-center lg:justify-start gap-4">
              <a 
               href="#contact"
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Empezar ahora
              </a>
<button 
  onClick={() => window.open('https://github.com/tu-usuario', '_blank')}
  className="px-8 py-4 border-2 border-gray-200 rounded-full font-bold hover:border-blue-600 hover:text-blue-600 transition-all"
>
  Ver Demo
</button>
            </div>
          </div>

          {/* Columna de Imagen (Aquí ocurre la magia de Next.js) */}
          <div className="lg:w-1/2 relative group">
            {/* Adorno decorativo detrás de la imagen */}
            <div className="absolute -inset-4 bg-blue-100 rounded-3xl blur-2xl opacity-50 group-hover:opacity-80 transition-opacity"></div>
            
            <div className="relative rounded-2xl overflow-hidden border border-gray-100 shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                alt="Dashboard de Nexcore" 
                width={1200} 
                height={800}
                priority // Esto le dice a Next.js que cargue esta imagen primero que nada
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};