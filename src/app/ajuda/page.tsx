import { Section } from "@/components/Section/section";
import { Button } from "@/components/Button/button";
import { Card } from "@/components/Card/card";

/**
 * Página "Peça Ajuda"
 * Contém orientações sobre como buscar atendimento e romper o ciclo de violência
 * Inclui dois botões de ação principais
 */
export default function Ajuda() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--lilas-claro)]">
      <main>
        {/* Seção Hero */}
        <Section background="lilas">
          <div className="text-center">
            <h1 className="font-bold text-[var(--roxo-escuro)] mb-3">
              PEÇA AJUDA
            </h1>
            <p className="text-base md:text-lg text-[var(--roxo-escuro)] opacity-80 max-w-2xl mx-auto">
              Orientações para buscar atendimento e romper o ciclo de violência.
            </p>
          </div>
        </Section>

        {/* Seção de Conteúdo Principal */}
        <Section background="rosa">
          <div className="w-full flex flex-col gap-4">
            {/* Bloco de Texto Explicativo */}
            <Card variant="default" className="mb-10">
              <div className="space-y-5 text-[var(--roxo-escuro)] flex flex-col gap-2">
                <h2 className="font-bold">
                  Como Proceder para Pedir Ajuda
                </h2>
                
                <p>
                  Se você está passando por uma situação de violência doméstica, saiba que você não está sozinha e que existem pessoas e serviços prontos para te ajudar.
                </p>
                
                <p>
                  <strong>Passos importantes:</strong>
                </p>
                <ul className="list-inside space-y-2.5 list-none">
                  <li>Reconheça que você está em uma situação de violência</li>
                  <li>Procure um local seguro quando possível</li>
                  <li>Entre em contato com os serviços de emergência</li>
                  <li>Busque apoio em delegacias especializadas</li>
                  <li>Procure redes de apoio com pessoas de confiança</li>
                </ul>
                
                <p className="mt-5 font-bold">
                  Lembre-se: pedir ajuda é um ato de coragem. Você merece viver sem violência e sem medo.
                </p>
              </div>
            </Card>

            {/* Botões de Ação */}
            <div className="flex flex-col mt-4 md:flex-row gap-3 md:gap-4 justify-center items-center mx-auto">
              <Button 
                href="tel:180"
                variant="primary"
                size="large"
                className="w-full md:w-auto p-4"
              >
                Ligar para Central de Emergência
              </Button>
              
              <Button 
                href="https://www.google.com/maps/search/delegacias+da+mulher"
                variant="secondary"
                size="large"
                className="w-full md:w-auto p-4"
              >
                Localizar Delegacias da Mulher
              </Button>
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}