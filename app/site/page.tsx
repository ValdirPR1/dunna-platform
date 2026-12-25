// Cache de 2 minutos (ISR) em vez de recalcular a página do zero a
// cada visita — é o principal motivo do carregamento lento no
// celular (LCP de ~5,5s no PageSpeed Insights). Os destaques ainda
// atualizam rapidinho, só não recalculam a cada clique.
export const revalidate = 120;

import type { Metadata } from "next";
import Hero from "@/components/site/Hero";
import IntroLogo from "@/components/site/IntroLogo";
import SearchBar from "@/components/site/SearchBar";
import HomeIntro from "@/components/site/HomeIntro";
import ManifestoHome from "@/components/site/ManifestoHome";
import ExperienciaDunna from "@/components/site/ExperienciaDunna";
import BannerProprietario from "@/components/site/BannerProprietario";
import Regions from "@/components/site/Regions";
import FeaturedDevelopments from "@/components/site/FeaturedDevelopments";
import UltimosArtigos from "@/components/site/UltimosArtigos";
import AvaliacoesHome from "@/components/site/AvaliacoesHome";
import CTA from "@/components/site/CTA";
import ImovelMosaico from "@/features/site/components/ImovelMosaico";
import { getFeaturedProperties } from "@/features/site/services/imoveis.service";

export const metadata: Metadata = {
  title: "Dunna Imob | Imóveis de praia em Porto de Galinhas e região",
  description:
    "Encontre apartamentos, casas e empreendimentos selecionados em Porto de Galinhas, Muro Alto, Praia dos Carneiros, Tamandaré e São Miguel dos Milagres. Especialistas em imóveis de praia no litoral de Pernambuco.",
  alternates: {
    canonical: "/site",
  },
  openGraph: {
    title: "Dunna Imob | Imóveis de praia em Porto de Galinhas e região",
    description:
      "Apartamentos, casas e empreendimentos selecionados no litoral de Pernambuco.",
    url: "/site",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default async function HomePage() {
  const destaques = await getFeaturedProperties();

  return (
    <>
      <IntroLogo />

      <Hero />

      <SearchBar />

      <div className="pb-28">

        <HomeIntro />

        <div className="mx-auto max-w-7xl px-6">
          <ImovelMosaico imoveis={destaques.slice(0, 6)} />
        </div>

      </div>

      <ManifestoHome />

      <FeaturedDevelopments />

      <ExperienciaDunna />

      <Regions />

      <BannerProprietario />

      <UltimosArtigos />

      <AvaliacoesHome />

      <CTA />
    </>
  );
}
