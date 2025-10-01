export const Denuncia = () => {
    return(
        <section
        className="flex flex-col items-center justify-center mt-8  mx-auto">
            <h2
            className="bg-[var(--rosa)] p-3 items-center text-[var(--roxo)] w-full text-center max-w-[1000px] text-3xl font-bold rounded-md">
                CANAIS DE DENÚNCIA
            </h2>
            <article
            className="bg-[var(--roxo)] flex flex-col gap-8 sm:gap-12 p-6 m-4 rounded-md text-[var(--roxo)] font-semibold">
                <div
                className="flex flex-row items-center gap-4 sm:gap-8">
                    <span
                    className="bg-[var(--vermelho-escuro)] text-[var(--roxo)] h-40 w-40 text-[80px] flex items-center justify-center mr-2 p-4">
                        180
                    </span>
                    <p
                    className="text-[var(--rosa)]">
                        Central de Atendimento à Mulher
                    </p>
                </div>
                <div
                className="flex flex-row items-center gap-4 sm:gap-8">
                    <span
                    className="bg-[var(--vermelho-escuro)] text-[var(--roxo)] h-40 w-40 text-[80px] flex items-center justify-center mr-2 p-4">
                        190
                    </span>
                    <p
                    className="text-[var(--rosa)]">
                        Polícia Militar
                    </p>
                </div>
            </article>
        </section>
    )
}