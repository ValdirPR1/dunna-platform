import type { Metadata } from "next";
import MiniSite from "../valdir/MiniSite";

// Link da bio do Ednaldo Silva. Dados do corretor (telefone, CRECI, foto)
// vêm do cadastro de corretores; os imóveis, da marcação no CRM.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Ednaldo Silva | Dunna Imóveis de Praia",
  description:
    "Imóveis de praia no litoral de Pernambuco e Alagoas com a Dunna Imóveis de Praia.",
  alternates: { canonical: "/ednaldo" },
  robots: { index: false, follow: false },
};

export default function EdnaldoPage() {
  return (
    <MiniSite
      config={{
        nome: "Ednaldo Silva",
        primeiroNome: "Ednaldo",
        buscaNome: "Ednaldo",
        campoMarcacao: "mostrar_minisite_ednaldo",
        whatsappPadrao: "5581995133378",
        whatsapp: "5581995133378",
        fotoHero: "/ednaldo/hero.jpg",
        instagram: {
          url: "https://www.instagram.com/porto_imobiliario/",
          texto: "Instagram @porto_imobiliario",
        },
        sobre: [
          "Com cerca de 4 anos de experiência, atuo com dedicação e visão comercial para encontrar o imóvel de praia certo no litoral de Pernambuco e de Alagoas.",
          "Atendimento com transparência e confiança, do primeiro contato até a entrega das chaves.",
        ],
      }}
    />
  );
}
