export const CTA = () => {
  return (
    <section className="py-20 bg-blue-600">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-8 tracking-tighter">
          ¿Listo para potenciar tu proyecto?
        </h2>
        <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto">
          Únete a NEXCORE hoy y descubre por qué miles de desarrolladores eligen nuestra arquitectura.
        </p>
        <a 
          href="#contact"
          className="px-10 py-4 bg-white text-blue-600 font-bold rounded-2xl hover:bg-gray-100 transition-all shadow-xl">
          Crear cuenta gratuita
        </a>
      </div>
    </section>
  );
};