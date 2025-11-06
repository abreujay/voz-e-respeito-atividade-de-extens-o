import { Card } from "@/components/Card/card";

/**
 * Componente que exibe os números de emergência
 * 180 - Central de Atendimento à Mulher
 * 190 - Polícia Militar
 * Utiliza grid responsivo conforme regras
 */
export const EmergencyNumbers = () => {
  const emergencyNumbers = [
    {
      number: "180",
      title: "Central de Atendimento à Mulher",
      description: "Ligue gratuitamente de qualquer lugar do Brasil"
    },
    {
      number: "190",
      title: "Polícia Militar",
      description: "Emergências - ligue em caso de perigo imediato"
    }
  ];
  
  return (
    <div className="responsive-grid">
      {emergencyNumbers.map((emergency) => (
        <Card key={emergency.number} variant="emergency" className="text-center">
          <div className="mb-6">
            <span className="text-6xl md:text-7xl lg:text-8xl font-bold text-[var(--roxo-escuro)] leading-none">
              {emergency.number}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-[var(--roxo-escuro)] mb-3">
            {emergency.title}
          </h3>
          <p className="text-base md:text-lg text-[var(--roxo-escuro)] opacity-80 leading-relaxed">
            {emergency.description}
          </p>
        </Card>
      ))}
    </div>
  );
};

