import Link from "next/link";

/**
 * Componente Button reutilizável
 * Usado para botões de ação principais e links
 */
interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  className?: string;
}

export const Button = ({ 
  children, 
  href, 
  onClick, 
  variant = "primary",
  size = "medium",
  className = ""
}: ButtonProps) => {
  // Estilos base do botão - minimalista e suave
  const baseStyles = "rounded-lg font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  // Variantes de cor - vermelho exclusivo para ações, hover mais escuro
  const variantStyles = {
    primary: "bg-[var(--vermelho)] text-white hover:bg-[#c0392b] focus:ring-[var(--vermelho)]",
    secondary: "bg-[var(--roxo-escuro)] text-white hover:bg-[#2d1749] focus:ring-[var(--roxo-escuro)]"
  };
  
  // Tamanhos com padding aumentado conforme solicitado (12px 24px ou 14px 28px)
  // py-3 = 12px, px-6 = 24px | md:py-3.5 = 14px, md:px-7 = 28px
  const sizeStyles = {
    small: "px-4 py-2 text-sm",
    medium: "px-6 py-3 text-base",
    large: "px-6 py-3 md:px-7 md:py-3.5 text-base md:text-lg"
  };
  
  const buttonClasses = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;
  
  // Se tiver href, renderiza como Link (Next.js)
  if (href) {
    // Se for link externo, usa <a>
    if (href.startsWith("http")) {
      return (
        <a 
          href={href} 
          target="_blank" 
          rel="noopener noreferrer"
          className={buttonClasses}
        >
          {children}
        </a>
      );
    }
    
    // Link interno usando Next.js Link
    return (
      <Link href={href} className={buttonClasses}>
        {children}
      </Link>
    );
  }
  
  // Botão com onClick
  return (
    <button onClick={onClick} className={buttonClasses}>
      {children}
    </button>
  );
};

