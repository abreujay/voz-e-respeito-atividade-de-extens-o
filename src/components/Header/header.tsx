import Image from "next/image"
import Link from "next/link"

export const Header = () => {
    return(
        <header className="flex flex-col mb-12 max-w-full">
            <div className="flex items-center w-full px-4 py-4">
                <div className="flex justify-between items-center w-full sm:hidden">
                    <div className="flex justify-center">
                        <Image
                            src="/logo.png"
                            alt="Logo Voz e Respeito"
                            width={80}
                            height={80}
                        />
                    </div>
                    <div className="flex justify-center flex-1 ml-4">
                        <h1 className="text-lg font-bold text-[var(--roxo)] text-center">
                            NÃO! A VIOLÊNCIA <br /> DOMÉSTICA
                        </h1>
                    </div>
                </div>
            
                <div className="hidden sm:flex justify-between items-center w-full">
                    <div className="flex-1 flex justify-center">
                        <Image
                            src="/logo.png"
                            alt="Logo Voz e Respeito"
                            width={100}
                            height={100}
                        />
                    </div>
                    <div className="flex-1 flex justify-center">
                        <h1 className="text-2xl font-bold text-[var(--roxo)] text-center">
                            NÃO! A VIOLÊNCIA <br /> DOMÉSTICA
                        </h1>
                    </div>
                    <div className="flex-1 flex justify-center">
                        <div className="flex flex-col text-sm text-[var(--vermelho-escuro)] font-bold text-center mt-8">
                            <p>
                                Em caso de suspeita ligue: <span className="font-bold text-[var(--roxo)]"> 180 </span>
                            </p>
                            <p>
                                Em caso de emergência ligue: <span className="font-bold text-[var(--roxo)]"> 190 </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <nav className="flex justify-between items-center w-full bg-[var(--rosa)] px-4 py-3">
                <div className="flex-1 flex justify-center">
                    <Link href="/" className="text-[var(--roxo)] font-semibold hover:text-[var(--vermelho-escuro)]">
                        HOME
                    </Link>
                </div>
                <div className="flex-1 flex justify-center">
                    <Link href="/ajuda" className="text-[var(--roxo)] font-semibold hover:text-[var(--vermelho-escuro)]">
                        PEÇA AJUDA 
                    </Link>
                </div>
                <div className="flex-1 flex justify-center">
                    <Link href="/sobre" className="text-[var(--roxo)] font-semibold hover:text-[var(--vermelho-escuro)]">
                        SOBRE NÓS
                    </Link>
                </div>
            </nav>
        </header>
    )
}