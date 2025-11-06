import Link from "next/link";

/**
 * Componente Card reutilizável
 * Usado para exibir informações em blocos destacados
 * Estilo minimalista e acolhedor conforme diretrizes
 */
interface CardProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "default" | "emergency" | "violence-type";
}

export const Card = ({ 
  children, 
  href, 
  onClick, 
  className = "",
  variant = "default"
}: CardProps) => {
  // Estilos base do card - minimalista e suave com conteúdo centralizado
  const baseStyles = "rounded-[12px] transition-all duration-300 flex flex-col items-center justify-center text-center";
  
  // Variantes de estilo harmoniosas com padding equilibrado
  const variantStyles = {
    default: "bg-[#ffffffee] p-6 md:p-7",
    emergency: "bg-[#FFCFF4dd] p-6 md:p-7 border border-[var(--roxo-escuro)] border-opacity-20 hover:border-opacity-40",
    "violence-type": "bg-[var(--roxo-escuro)] text-white p-6 md:p-7 cursor-pointer hover:bg-[#2d1749] transition-colors"
  };
  
  const cardClasses = `${baseStyles} ${variantStyles[variant]} ${className}`;
  
  // Se tiver href, renderiza como Link
  if (href) {
    return (
      <Link href={href} className={cardClasses}>
        {children}
      </Link>
    );
  }
  
  // Se tiver onClick, renderiza como div clicável
  if (onClick) {
    return (
      <div onClick={onClick} className={cardClasses}>
        {children}
      </div>
    );
  }
  
  // Card estático
  return (
    <div className={cardClasses}>
      {children}
    </div>
  );
};

