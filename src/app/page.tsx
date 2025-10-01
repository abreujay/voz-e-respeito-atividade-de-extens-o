import { Denuncia } from "@/components/Denuncia/denuncia";
import { Medidas } from "@/components/Medidas/medidas";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <main>
        <section
        className="flex flex-col sm:flex-row items-center justify-center">
          <h2
          className="text-5xl font-bold text-[var(--roxo)] text-center m-8">
            VOCÊ <span className="text-[var(--vermelho-escuro)]"> NÃO </span> <br/> ESTÁ <br/> SOZINHA!
          </h2>
          <div className="flex items-end gap-4">
            <div className="w-[285px] sm:w-[315px] h-[320px] rounded-full overflow-hidden">
                <Image
                src="/mao.png"
                alt="Imagem de uma mão simbolizando apoio"
                width={315}
                height={320}
                className="object-cover w-full h-full rounded-full opacity-78 blur-[13.5]"
                />
            </div>
            <Link 
            href={"https://wa.me/556196100180"}
            className="w-[70px] h-[80px] rounded-full overflow-hidden bg-[var(--rosa)] p-2 hover:scale-110 transition-transform duration-300 cursor-pointer">
              <Image
              src="/whatsapp.png"
              alt="Imagem do WhatsApp"
              width={70}
              height={76}
              className="w-full h-full object-contain"
            />
            </Link>
          </div>
        </section>
        <Denuncia />
        <Medidas />
      </main>
    </div>
  );
}
