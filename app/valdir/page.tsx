import type { Metadata } from "next";
import MiniSite from "./MiniSite";

// Link da bio do Instagram do Valdir. Lê os imóveis direto do banco,
// então preço, fotos e lista sempre acompanham o cadastro.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Valdir Pereira | Dunna Imóveis de Praia",
  description:
    "Imóveis de praia no litoral de Pernambuco e Alagoas: Porto de Galinhas, Carneiros, Muro Alto, Tamandaré e Milagres. CRECI-PE 15495 · CRECI-AL 11879.",
  alternates: { canonical: "/valdir" },
  robots: { index: false, follow: false },
};

export default function ValdirPage() {
  return (
    <MiniSite
      config={{
        nome: "Valdir Pereira",
        primeiroNome: "Valdir",
        buscaCreci: "15495",
        campoMarcacao: "mostrar_minisite_valdir",
        creciRotulo: "CRECI-PE 15495 · CRECI-AL 11879",
        whatsappPadrao: "5581999888975",
        fotoHero: "/valdir/hero.jpg",
        instagram: {
          url: "https://www.instagram.com/valdirpereira.imoveis/",
          texto: "Instagram @valdirpereira.imoveis",
        },
        youtube: "https://www.youtube.com/@valdirpereiracorretor",
        sobre: [
          "Há mais de 10 anos ajudo famílias e investidores a encontrar o imóvel de praia certo no litoral de Pernambuco e de Alagoas.",
          "Atendimento com transparência e confiança, do primeiro contato até a entrega das chaves.",
        ],
      }}
    />
  );
}
