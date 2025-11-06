import Link from "next/link";
import { Card } from "@/components/Card/card";

/**
 * Componente que exibe os 4 tipos de violência em quadrantes clicáveis
 * Utiliza grid responsivo conforme regras
 */
export const TypesOfViolence = () => {
  const violenceTypes = [
    {
      id: "psicologica",
      title: "Psicológica",
      description: "Agressões verbais, ameaças, humilhação e controle"
    },
    {
      id: "fisica",
      title: "Física",
      description: "Bater, chutar, empurrar ou qualquer forma de agressão corporal"
    },
    {
      id: "sexual",
      title: "Sexual",
      description: "Forçar relações sexuais ou qualquer ato sexual não consentido"
    },
    {
      id: "patrimonial",
      title: "Patrimonial",
      description: "Destruir ou reter bens, documentos e recursos financeiros"
    }
  ];
  
  return (
    <div className="responsive-grid">
      {violenceTypes.map((type) => (
        <Link 
          key={type.id}
          href={`/tipos-violencia/${type.id}`}
          className="block"
        >
          <Card variant="violence-type" className="h-full min-h-[200px] flex flex-col justify-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">{type.title}</h3>
            <p className="text-base md:text-lg opacity-90 leading-relaxed">{type.description}</p>
          </Card>
        </Link>
      ))}
    </div>
  );
};

