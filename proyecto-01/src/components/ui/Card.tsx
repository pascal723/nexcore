// src/components/ui/Card.tsx
interface CardProps {
  title: string;
  description: string;
  icon?: string;
}

export const Card = ({ title, description, icon }: CardProps) => {
  return (
    <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="text-3xl mb-4">{icon || "🚀"}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
};