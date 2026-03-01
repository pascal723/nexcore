// src/data/pricing.ts
export const pricingPlans = [
  {
    name: "Básico",
    price: "0",
    features: ["Proyecto único", "Tailwind v4", "Soporte comunitario"],
    buttonText: "Empezar gratis",
    highlight: true,
    badgeText: " basico" // <--- Nuevo mensaje
  },
  {
    name: "Pro",
    price: "29",
    features: ["Proyectos ilimitados", "Componentes Premium", "Soporte prioritario"],
    buttonText: "Suscribirse ahora",
    highlight: true,
    badgeText: "Más Popular" // <--- Nuevo mensaje
  },
  {
    name: "Enterprise",
    price: "99",
    features: ["Customización total", "Seguridad avanzada", "Manager dedicado"],
    buttonText: "Contactar ventas",
    highlight: true,
    badgeText: "Mejor Valor" // <--- Nuevo mensaje
  },
];