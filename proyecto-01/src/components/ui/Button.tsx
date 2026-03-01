// src/components/ui/Button.tsx
interface ButtonProps {
  text: string;
  className?: string; // Para que acepte los colores que le pasamos
  onClick?: () => void;
}

export const Button = ({ text, className, onClick }: ButtonProps) => {
  return (
    <button 
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-semibold transition-all active:scale-95 ${className}`}
    >
      {text}
    </button>
  );
};