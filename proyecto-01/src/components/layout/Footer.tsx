import { navLinks } from "@/data/navLinks";

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Columna 1: Branding */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 group">
        <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
          <span className="text-xl">🚀</span>
       </div>
         <span className="text-xl font-black tracking-tighter text-gray-900 uppercase">
          Nex<span className="text-blue-600">core</span>
         </span>
       </div>
            <p className="text-gray-500 max-w-xs leading-relaxed">
              Construyendo el futuro de la web con Next.js 15 y Tailwind v4. 
              Arquitectura limpia para proyectos escalables.
            </p>
          </div>

          {/* Columna 2: Links Rápidos */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Navegación</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-gray-500 hover:text-blue-600 transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Legal / Otros */}
          <div>
            <h4 className="font-bold text-gray-900 mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">Privacidad</a></li>
              <li><a href="#" className="text-gray-500 hover:text-blue-600 transition-colors text-sm">Términos</a></li>
            </ul>
          </div>
        </div>

        {/* Línea final */}
        <div className="border-t border-gray-50 pt-8 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Tu Proyecto. Casi todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <span className="text-gray-300 hover:text-blue-600 cursor-pointer transition-colors text-sm font-medium">Twitter</span>
            <span className="text-gray-300 hover:text-blue-600 cursor-pointer transition-colors text-sm font-medium">GitHub</span>
          </div>
        </div>
      </div>
    </footer>
  );
};