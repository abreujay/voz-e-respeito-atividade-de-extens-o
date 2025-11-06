import { Section } from "@/components/Section/section";
import { Card } from "@/components/Card/card";
import { Button } from "@/components/Button/button";
import Link from "next/link";

/**
 * Página "Sobre Nós"
 * Apresenta informações sobre o projeto e seus objetivos
 * Inclui botão "Voltar ao início" no final
 */
export default function Sobre() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--lilas-claro)]">
      <main>
        {/* Seção Hero */}
        <Section background="lilas">
          <div className="text-center">
            <h1 className="font-bold text-[var(--roxo-escuro)]">
              SOBRE NÓS
            </h1>
          </div>
        </Section>

        {/* Seção de Conteúdo */}
        <Section background="rosa">
          <div className="w-full space-y-10 flex flex-col gap-4">
            {/* Bloco: Quem Somos */}
            <Card variant="default">
              <h2 className="font-bold text-[var(--roxo-escuro)] mb-5">
                Quem Somos
              </h2>
              <div className="text-[var(--roxo-escuro)] space-y-4">
                <p>
                  O <strong>STOP - Não à Violência Doméstica</strong> é um projeto institucional dedicado ao apoio e conscientização sobre violência doméstica. Somos um grupo de estudantes desenvolvendo este projeto de extensão com o objetivo de contribuir para a sociedade.
                </p>
                <p>
                  Nosso objetivo é fornecer informações claras, recursos de apoio e orientações para pessoas que estão enfrentando ou conhecem alguém que está passando por situações de violência doméstica.
                </p>
                <p>
                  Acreditamos que todas as pessoas merecem viver em segurança, respeito e dignidade. Nossa missão é quebrar o silêncio e oferecer um caminho para a busca de ajuda.
                </p>
              </div>
            </Card>

            {/* Bloco: Objetivo do Projeto */}
            <Card variant="default">
              <h2 className="font-bold text-[var(--roxo-escuro)] mb-5">
                Objetivo do Projeto
              </h2>
              <div className="text-[var(--roxo-escuro)] space-y-4">
                <p>
                  O projeto tem como objetivo principal:
                </p>
                <ul className="list-none list-inside space-y-2.5">
                  <li>Conscientizar sobre os diferentes tipos de violência doméstica</li>
                  <li>Fornecer informações sobre canais de denúncia e atendimento</li>
                  <li>Orientar sobre como buscar ajuda e proteção</li>
                  <li>Promover um ambiente de acolhimento e segurança</li>
                  <li>Quebrar o ciclo de violência através da informação e do apoio</li>
                </ul>
                <p className="mt-5">
                  Este site foi criado com o propósito de ser um espaço seguro, acessível e informativo, onde qualquer pessoa possa encontrar recursos e orientações para lidar com situações de violência doméstica.
                </p>
              </div>
            </Card>

            {/* Botão Voltar ao Início */}
            <div className="flex justify-center items-center mt-10 mx-auto">
              <Link href="/">
                <Button variant="secondary" size="large">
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