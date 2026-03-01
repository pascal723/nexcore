"use client";
import { useActionState, useRef, useEffect, useState} from "react";
import { sendContactMessage } from "@/app/actions/contact";

export const Contact = () => {
  const [state, formAction, isPending] = useActionState(sendContactMessage, { success: false, message: "" });
  const formRef = useRef<HTMLFormElement>(null);
  // Nuevo estado para controlar la visibilidad del cartel
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (state?.success) {
      // 1. Limpiamos los campos del formulario
      formRef.current?.reset();
      
      // 2. Mostramos el cartel
      setShowNotification(true);

      // 3. Lo ocultamos automáticamente después de 5 segundos
      const timer = setTimeout(() => {
        setShowNotification(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [state]);
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Info de contacto */}
          <div className="bg-blue-600 p-12 text-white md:w-1/3">
            <h3 className="text-2xl font-bold mb-6">Contacto</h3>
            <p className="opacity-80 mb-8 text-sm">¿Tienes dudas? Escríbenos y nuestro equipo te responderá en menos de 24hs.</p>
            <div className="space-y-4 text-sm">
              <p>📍 Buenos Aires, Argentina</p>
              <p>📧 hola@nexcore.com</p>
            </div>
          </div>

          {/* Formulario real */}
          <form action={formAction} className="p-12 md:w-2/3 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
              <input name="name" type="text" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input name="email" type="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mensaje</label>
              <textarea name="message" rows={4} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"></textarea>
            </div>

          <button 
            disabled={isPending}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl disabled:bg-gray-400"
          >
            {isPending ? "Enviando..." : "Enviar mensaje"}
          </button>

          {/* EL CARTEL: Ahora depende de 'showNotification' */}
          {showNotification && state?.success && (
            <div className="mt-4 p-4 bg-green-100 border border-green-200 text-green-700 rounded-xl text-center animate-bounce">
              {state.message}
            </div>
          )}
          
          {/* Mensaje de error por si algo falla (este no se borra solo para que el usuario sepa) */}
          {state?.success === false && state?.message && (
            <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-xl text-center">
              {state.message}
            </div>
          )}
          </form>
        </div>
      </div>
    </section>
  );
};