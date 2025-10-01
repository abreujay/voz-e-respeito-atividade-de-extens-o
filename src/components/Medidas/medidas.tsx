import Image from "next/image"
import Link from "next/link"

export const Medidas = () => {
    return(
        <section
        className="flex flex-col items-center justify-center mt-8  mx-auto">
            <h2
            className="bg-[var(--rosa)] p-3 items-center text-[var(--roxo)] w-full text-center max-w-[1000px] text-3xl font-bold rounded-md">
                MEDIDAS PROTETIVAS E PREVENÇÃO
            </h2>
            <article className="grid grid-cols-2 w-full max-w-[1000px] mt-8 p-2">
                {/* Primeira linha: Explicação + Imagem */}
                <div className="bg-[var(--roxo)] p-4 rounded-tr-[160px] rounded-bl-[160px] h-[300px] w-full flex items-center justify-center text-[var(--rosa)] font-semibold text-center">
                    Campanhas de informação sobre igualdade de gênero e prevenção da violência doméstica
                </div>
                <div className="h-[300px] w-full">
                    <Image
                    src="/medidas3.jpg"
                    alt="Imagem ilustrativa sobre medidas protetivas"
                    width={600}
                    height={400}
                    className="w-full h-full object-cover rounded-tl-[160px] rounded-br-[160px]"
                    />
                </div>

                {/* Segunda linha: Imagem + Explicação */}
                <div className="h-[300px] w-full">
                    <Image
                    src="/medidas2.webp"
                    alt="Imagem ilustrativa sobre medidas protetivas"
                    width={600}
                    height={400}
                    className="w-full h-full object-cover rounded-tl-[160px] rounded-br-[160px]"
                    />
                </div>
                <div className="bg-[var(--roxo)] p-4 rounded-tr-[160px] rounded-bl-[160px] h-[300px] w-full flex items-center justify-center text-[var(--rosa)] font-semibold text-center">
                    Afastamento do agressor do lar e proibição de contato com a vítima
                </div>

                <Link 
                href="/ajuda" 
                className="bg-[var(--rosa)] p-3 items-center text-[var(--roxo)] w-full text-center text-3xl font-bold rounded-md mt-8 col-span-2 flex justify-center">
                    Ver artigos
                </Link>
            </article>
        </section>
    )
}