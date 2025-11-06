/**
 * Componente Section reutilizável
 * Usado para agrupar conteúdo em seções da página
 * Utiliza container central harmonioso com espaçamento adequado
 */
interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: "default" | "lilas" | "rosa";
}

export const Section = ({ 
  children, 
  className = "",
  background = "default"
}: SectionProps) => {
  // Cores de fundo suaves
  const backgroundStyles = {
    default: "bg-transparent",
    lilas: "bg-[var(--lilas-claro)]",
    rosa: "bg-[var(--rosa-pastel)]"
  };
  
  // Padding vertical com respiro visual adequado e equilibrado
  const sectionClasses = `pt-16 pb-16 md:pt-20 md:pb-20 ${backgroundStyles[background]} ${className}`;
  
  return (
    <section className={sectionClasses}>
      <div className="container text-center">
        {children}
      </div>
    </section>
  );
};

