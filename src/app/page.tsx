import Image from "next/image";
import { Section } from "@/components/Section/section";
import { EmergencyNumbers } from "@/components/EmergencyNumbers/emergency-numbers";
import { TypesOfViolence } from "@/components/TypesOfViolence/types-of-violence";

/**
 * Página Inicial do site "STOP - Não à Violência Doméstica"
 * Exibe:
 * - Título central com imagem de mão aberta
 * - Números de emergência (180 e 190)
 * - Tipos de violência em 4 quadrantes clicáveis
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--lilas-claro)]">
      <main>
        {/* Seção Hero - Título e Imagem */}
        <Section background="lilas">
          <div className="hero-section flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">
            {/* Título Central */}
            <div className="text-center flex-1 w-full">
              <h1 className="font-bold text-[var(--roxo-escuro)] leading-tight">
                VOCÊ NÃO ESTÁ SOZINHA
              </h1>
            </div>
            
            {/* Imagem Circular da Mão */}
            <div className="w-full max-w-[280px] md:max-w-[320px] lg:max-w-[360px] flex-shrink-0">
              <Image
                src="/mao.png"
                alt="Mão aberta - sinal de pedido de ajuda"
                width={400}
                height={400}
                className="hero-image"
                priority
              />
            </div>
          </div>
        </Section>

        {/* Seção de Números de Emergência */}
        <Section background="rosa" className="section-spacing">
          <h2 className="font-bold text-[var(--roxo-escuro)] mb-10">
            NÚMEROS DE EMERGÊNCIA
          </h2>
          <EmergencyNumbers />
        </Section>

        {/* Seção de Tipos de Violência */}
        <Section background="lilas" className="section-spacing">
          <h2 className="font-bold text-[var(--roxo-escuro)] mb-10">
            TIPOS DE VIOLÊNCIA
          </h2>
          <TypesOfViolence />
        </Section>
      </main>
    </div>
  );
}
