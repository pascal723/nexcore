import { pricingPlans } from "@/data/pricing";
import { Button } from "../ui/Button";

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
            Planes a tu medida
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Escoge el plan que mejor se adapte a tu flujo de trabajo. Sin comisiones ocultas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.name}
              className={`relative p-8 rounded-3xl transition-all duration-500 bg-white ${
                plan.highlight 
                ? "bg-white border-2 border-blue-600 shadow-xl scale-110 z-10" 
                : "bg-white border border-gray-200 hover:shadow-lg"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
              {plan.badgeText} {/* <--- Aquí se muestra el mensaje distinto */}
           
                </span>
              )}
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-gray-900">${plan.price}</span>
                <span className="text-gray-500">/mes</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-gray-600">
                    <span className="text-blue-600">✓</span> {feature}
                  </li>
                ))}
              </ul>

              <Button 
                text={plan.buttonText} 
                className={`w-full py-3 ${
                  plan.highlight 
                  ? "bg-blue-600 text-white hover:bg-blue-700" 
                  : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`} 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};