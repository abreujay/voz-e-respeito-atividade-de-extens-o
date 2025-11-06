import { Section } from "@/components/Section/section";
import { Card } from "@/components/Card/card";
import { Button } from "@/components/Button/button";
import Link from "next/link";
import { notFound } from "next/navigation";

/**
 * Página dinâmica para exibir informações sobre cada tipo de violência
 * Acessada quando o usuário clica em um dos quadrantes na página inicial
 */
interface TipoViolenciaPageProps {
  params: Promise<{ tipo: string }>;
}

const tiposViolencia = {
  psicologica: {
    title: "Violência Psicológica",
    description: "A violência psicológica é caracterizada por agressões verbais, ameaças, humilhação e controle que causam danos emocionais e psicológicos à vítima.",
    detalhes: [
      "Ameaças constantes e intimidação",
      "Humilhação e desvalorização",
      "Controle sobre a vida social e financeira",
      "Isolamento de família e amigos",
      "Críticas excessivas e destruição da autoestima",
      "Gaslighting (manipulação psicológica)"
    ],
    oQueFazer: "Se você está sofrendo violência psicológica, saiba que isso também é crime e você tem direito à proteção. Busque ajuda através dos canais de denúncia."
  },
  fisica: {
    title: "Violência Física",
    description: "A violência física envolve qualquer forma de agressão corporal, como bater, chutar, empurrar ou qualquer ato que cause danos físicos.",
    detalhes: [
      "Bater, espancar ou chutar",
      "Empurrar, agarrar ou arrastar",
      "Queimar ou causar ferimentos",
      "Usar objetos como arma",
      "Ameaças físicas",
      "Qualquer forma de agressão corporal"
    ],
    oQueFazer: "Em caso de violência física imediata, ligue 190 (Polícia Militar) ou 180 (Central de Atendimento à Mulher). Busque ajuda médica se necessário."
  },
  sexual: {
    title: "Violência Sexual",
    description: "A violência sexual ocorre quando há forçar relações sexuais ou qualquer ato sexual não consentido, incluindo assédio e exploração.",
    detalhes: [
      "Forçar relações sexuais",
      "Atos sexuais não consentidos",
      "Assédio sexual",
      "Exploração sexual",
      "Impedir o uso de métodos contraceptivos",
      "Qualquer forma de coerção sexual"
    ],
    oQueFazer: "Violência sexual é crime grave. Busque ajuda imediatamente através dos canais de denúncia. Se possível, preserve evidências e procure atendimento médico."
  },
  patrimonial: {
    title: "Violência Patrimonial",
    description: "A violência patrimonial envolve a destruição ou retenção de bens, documentos e recursos financeiros da vítima.",
    detalhes: [
      "Destruir documentos pessoais",
      "Reter ou destruir bens",
      "Controle financeiro excessivo",
      "Impedir o acesso ao próprio dinheiro",
      "Destruir propriedade pessoal",
      "Fraudar ou roubar recursos"
    ],
    oQueFazer: "A violência patrimonial também é crime. Documente os danos e busque ajuda jurídica. Mantenha cópias de documentos importantes em local seguro."
  }
};

export default async function TipoViolenciaPage({ params }: TipoViolenciaPageProps) {
  const { tipo } = await params;

  const tipoInfo = tiposViolencia[tipo as keyof typeof tiposViolencia];
  
  if (!tipoInfo) {
    notFound();
  }
  
  return (
    <div className="min-h-screen flex flex-col bg-[var(--lilas-claro)]">
      <main>
        {/* Seção Hero */}
        <Section background="lilas">
          <div className="text-center">
            <h1 className="font-bold text-[var(--roxo-escuro)] mb-5">
              {tipoInfo.title}
            </h1>
            <p className="text-base md:text-lg text-[var(--roxo-escuro)] opacity-80 max-w-2xl mx-auto">
              {tipoInfo.description}
            </p>
          </div>
        </Section>

        {/* Seção de Conteúdo */}
        <Section background="rosa">
          <div className="w-full space-y-10 flex flex-col gap-4">
            {/* Bloco: Detalhes */}
            <Card variant="default">
              <h2 className="font-bold text-[var(--roxo-escuro)] mb-5">
                Características e Exemplos
              </h2>
              <ul className="list-none list-inside space-y-2.5 text-[var(--roxo-escuro)]">
                {tipoInfo.detalhes.map((detalhe, index) => (
                  <li key={index}>{detalhe}</li>
                ))}
              </ul>
            </Card>

            {/* Bloco: O que fazer */}
            <Card variant="default">
              <h2 className="font-bold text-[var(--roxo-escuro)] mb-5">
                O que fazer
              </h2>
              <p className="text-[var(--roxo-escuro)] leading-relaxed">
                {tipoInfo.oQueFazer}
              </p>
            </Card>

            {/* Botões de Ação */}
            <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center items-center mx-auto">
              <Link href="/ajuda">
                <Button variant="primary" size="large" className="w-full md:w-auto">
                  Peça Ajuda
                </Button>
              </Link>
              
              <Link href="/">
                <Button variant="secondary" size="large" className="w-full md:w-auto">
                  Voltar ao início
                </Button>
              </Link>
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}

