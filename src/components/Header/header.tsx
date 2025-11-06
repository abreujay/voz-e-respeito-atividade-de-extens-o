import Image from "next/image"
import Link from "next/link"

export const Header = () => {
    return(
        <header className="flex flex-col mb-12 max-w-full bg-[var(--roxo-escuro)] text-white">
            <div className="flex items-center w-full px-4 py-4">
                {/* Layout mobile */}
                <div className="flex justify-between items-center w-full sm:hidden">
                    <div className="flex items-center">
                        <Image
                            src="/logo.png"
                            alt="Logo STOP - Não à Violência Doméstica"
                            width={100}
                            height={100}
                            className="w-20 h-20"
                        />
                    </div>
                    <div className="flex-1 flex justify-center ml-4">
                        <h1 className="text-lg font-bold text-white text-center">
                            STOP - NÃO À <br /> VIOLÊNCIA DOMÉSTICA
                        </h1>
                    </div>
                </div>
            
                {/* Layout desktop */}
                <div className="hidden sm:flex justify-between items-center w-full container">
                    {/* Logo à esquerda */}
                    <div className="flex items-center">
                        <Image
                            src="/logo.png"
                            alt="Logo STOP - Não à Violência Doméstica"
                            width={120}
                            height={120}
                            className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32"
                        />
                    </div>
                    
                    {/* Título centralizado */}
                    <div className="flex-1 flex justify-center">
                        <h1 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-white text-center">
                            STOP - NÃO À <br /> VIOLÊNCIA DOMÉSTICA
                        </h1>
                    </div>
                    
                    {/* Números de emergência à direita */}
                    <div className="flex items-center">
                        <div className="flex flex-col text-xs md:text-sm lg:text-base text-white font-bold text-right opacity-90">
                            <p>
                                Em caso de suspeita ligue: <span className="font-bold"> 180 </span>
                            </p>
                            <p>
                                Em caso de emergência ligue: <span className="font-bold"> 190 </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navegação */}
            <nav className="flex justify-between items-center w-full bg-[var(--roxo-escuro)] py-3 md:py-4">
                <div className="container flex justify-between items-center">
                    {/* Links à direita */}
                    <div className="ml-auto flex items-center gap-6 md:gap-8">
                        <Link href="/" className="text-base md:text-lg text-white font-semibold hover:opacity-80 hover:underline transition-all duration-200">
                            HOME
                        </Link>
                        <Link href="/ajuda" className="text-base md:text-lg text-white font-semibold hover:opacity-80 hover:underline transition-all duration-200">
                            PEÇA AJUDA 
                        </Link>
                        <Link href="/sobre" className="text-base md:text-lg text-white font-semibold hover:opacity-80 hover:underline transition-all duration-200">
                            SOBRE NÓS
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    )
}