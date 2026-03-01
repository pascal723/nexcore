import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Pricing } from "@/components/sections/Pricing";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* 1. Navegación fija en la parte superior */}
      <Navbar />
      
      <main>
        {/* 2. Sección principal con Imagen optimizada */}
        <Hero />
        
        {/* 3. Sección de beneficios con animaciones suaves */}
        <Features />
        
        {/* 4. Tabla de precios con tarjetas interactivas */}
        <Pricing />

        <Contact /> {/* Nueva sección */}
        {/* 5. Llamado a la acción final antes del cierre */}
        <CTA />
      </main>

      {/* 6. Pie de página con enlaces y redes sociales */}
      <Footer />
    </div>
  );
}