"use client"; // <--- 1. AGREGAR ESTO ARRIBA DE TODO

import { features } from "@/data/features";
import { FadeIn } from "../ui/FadeIn";

export const Features = () => {
  // 2. FUNCIÓN PARA WHATSAPP
  const handleWhatsApp = (featureTitle: string) => {
    const phone = "5491122334455"; // Reemplaza por tu número real
    const message = `¡Hola! Me interesa saber más sobre el servicio de: ${featureTitle}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="features" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
           <h2 className="text-4xl font-bold">Nuestros Productos y Servicios</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FadeIn key={feature.title}>
              {/* 3. HACEMOS QUE LA TARJETA SEA CLICKEABLE */}
              <div 
                onClick={() => handleWhatsApp(feature.title)}
                className="p-8 rounded-2xl border border-gray-100 hover:border-blue-500 hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="text-4xl mb-4 animate-float inline-block">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
                <span className="mt-4 inline-block text-blue-600 font-semibold text-sm">
                  Consultar ahora →
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};