"use client"; // <--- Importante: esto permite usar hooks como useState y useEffect

import { useState, useEffect } from "react";
import { navLinks } from "@/data/navLinks";
import { Button } from "../ui/Button";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Estado para el menú móvil

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4 
      ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      
      <div className="max-w-7xl mx-auto flex justify-between items-center">
       <div className="flex items-center gap-2 group">
      <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
      <span className="text-xl">🚀</span>
     </div>
       <span className="text-xl font-black tracking-tighter text-gray-900 uppercase">
       Nex<span className="text-blue-600">core</span>
       </span>
      </div>
        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium hover:text-blue-600 transition-colors">
              {link.name}
            </a>
          ))}
          <div className="hidden md:flex items-center space-x-8">
  {/* ... tus otros links ... */}
  
  <a 
    href="#contact" 
    className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200/50"
  >
    Empezar
  </a>
</div>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden text-gray-600 p-2" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"} {/* Un icono simple de texto, podés usar Lucide-React después */}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b transition-all duration-300 overflow-hidden ${
        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      }`}>
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <a 
              key={link.href} 
              href={link.href} 
              onClick={() => setIsOpen(false)} // Cierra el menú al hacer clic
              className="text-lg font-medium text-gray-700 border-b border-gray-50 pb-2"
            >
              {link.name}
            </a>
          ))}
         <a
      href="#contact"
      onClick={() => setIsOpen(false)}
      className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg font-bold shadow-md"
    >
      Empezar
    </a>
        </div>
      </div>
    </nav>
  );
};



