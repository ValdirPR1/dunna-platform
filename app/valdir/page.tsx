import type { Metadata } from "next";
import Image from "next/image";
import { Outfit } from "next/font/google";
import { Building2, User, PlayCircle } from "lucide-react";
import "../site/site.css";
import {
  getCorretorPorCreci,
  getImoveisDoCorretor,
} from "@/features/site/services/imoveis.service";
import { SEM_OTIMIZACAO_IMAGEM } from "@/lib/imagemConfig";

// Página do link da bio do Instagram do Valdir. Lê os imóveis direto
// do banco (mesma fonte do site), então preço, fotos e lista sempre
// acompanham o que está cadastrado — atualiza a cada 60 segundos.
export const revalidate = 60;

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

const CRECI_VALDIR = "15495";
const WHATSAPP_PADRAO = "5581999888975";
const INSTAGRAM = "https://www.instagram.com/valdirpereira.imoveis/";
const YOUTUBE = "https://www.youtube.com/@valdirpereiracorretor";
const SITE = "/site";

export const metadata: Metadata = {
  title: "Valdir Pereira | Dunna Imóveis de Praia",
  description:
    "Imóveis de praia no litoral de Pernambuco: Porto de Galinhas, Carneiros, Muro Alto e Tamandaré. CRECI 15495.",
  alternates: { canonical: "/valdir" },
};

function formatarPreco(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function soDigitos(telefone: string | null | undefined) {
  const d = (telefone ?? "").replace(/\D/g, "");
  if (!d) return WHATSAPP_PADRAO;
  return d.startsWith("55") ? d : `55${d}`;
}

function linkWhatsapp(numero: string, texto: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

export default async function ValdirPage() {
  const corretor = await getCorretorPorCreci(CRECI_VALDIR);
  const imoveis = corretor ? await getImoveisDoCorretor(corretor.id, 8) : [];
  const numero = soDigitos(corretor?.telefone);

  const Titulo = ({
    children,
    id,
  }: {
    children: React.ReactNode;
    id?: string;
  }) => (
    <h2 id={id} className="rotulo-luxo mb-5 mt-12 scroll-mt-20 text-gold">
      <span className="fio-luxo" />
      {children}
    </h2>
  );

  return (
    <div className={`${outfit.variable} site-luxo`}>
      <style>{`html{scroll-behavior:smooth}`}</style>
      <main className="pb-12">
        <header className="relative isolate overflow-hidden bg-[#0a0a0a] text-center text-white">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] sm:aspect-[5/6]">
            <Image
              src="/valdir/hero.jpg"
              alt="Valdir Pereira"
              fill
              sizes="(max-width: 560px) 100vw, 560px"
              className="object-cover object-[50%_15%]"
              priority
            />
            {/* tinge dourado sobre a foto + degradê para o preto embaixo */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold/30 via-transparent to-[#0a0a0a]/40 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/55 via-35% to-transparent to-65%" />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0a0a0a]/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gold-dark/40 to-transparent" />

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo/dunna-site-branco.png"
              alt="Dunna Imóveis de Praia"
              className="entrada-luxo absolute left-1/2 top-6 h-9 w-auto -translate-x-1/2"
            />

            <div className="absolute inset-x-0 bottom-0 px-6 pb-14">
              <h1 className="entrada-luxo-2 text-4xl text-white">
                Valdir Pereira
              </h1>
              <p className="entrada-luxo-3 mt-2 text-sm font-light text-white/80">
                Dunna Imóveis de Praia · Litoral de Pernambuco
              </p>
              <span className="rotulo-luxo entrada-luxo-3 mt-4 inline-block border border-gold/70 px-3 py-1.5 text-gold-light">
                CRECI {CRECI_VALDIR}
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[480px] px-5">
          <a
            href={linkWhatsapp(
              numero,
              "Olá Valdir! Vi seu Instagram e quero receber mais informações sobre imóveis de praia."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="relative -mt-8 block bg-gradient-to-r from-gold-dark via-gold to-gold-light px-4 py-4 text-center text-white shadow-xl transition hover:brightness-110"
          >
            <span className="rotulo-luxo block">
              Falar com o Valdir no WhatsApp
            </span>
            <small className="mt-1 block text-xs font-light text-white/85">
              Receba valores, plantas e condições
            </small>
          </a>

          <nav
            aria-label="Menu"
            className="sticky top-0 z-40 mt-5 flex items-stretch justify-between bg-gradient-to-r from-[#0a0a0a] via-[#1c1a17] to-[#2a2218] shadow-lg ring-1 ring-gold/30"
          >
            <a
              href="#imoveis"
              className="flex flex-1 items-center justify-center gap-2 px-2 py-3.5 text-white/85 transition hover:text-gold-light"
            >
              <Building2 size={16} />
              <span className="rotulo-luxo !text-[0.65rem]">Imóveis</span>
            </a>
            <a
              href="#sobre"
              className="flex flex-1 items-center justify-center gap-2 border-x border-gold/20 px-2 py-3.5 text-white/85 transition hover:text-gold-light"
            >
              <User size={16} />
              <span className="rotulo-luxo !text-[0.65rem]">Sobre</span>
            </a>
            <a
              href={YOUTUBE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 px-2 py-3.5 text-white/85 transition hover:text-gold-light"
            >
              <PlayCircle size={16} />
              <span className="rotulo-luxo !text-[0.65rem]">YouTube</span>
            </a>
          </nav>

          <Titulo id="imoveis">Imóveis em destaque</Titulo>

          {imoveis.length === 0 && (
            <p className="bg-white p-4 text-sm text-slate-600 shadow-sm">
              Veja todos os imóveis disponíveis no site da Dunna.
            </p>
          )}

          {imoveis.map((imovel) => {
            const local = [imovel.bairro, imovel.cidade]
              .filter(Boolean)
              .join(" · ");
            const specs = [
              imovel.quartos
                ? `${imovel.quartos} ${imovel.quartos === 1 ? "quarto" : "quartos"}`
                : null,
              imovel.area_privativa ? `${imovel.area_privativa} m²` : null,
            ]
              .filter(Boolean)
              .join(" · ");

            return (
              <a
                key={imovel.id}
                href={`/site/imoveis/${imovel.slug}`}
                className="zoom-luxo mb-5 block overflow-hidden bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#d9cfc2] via-[#c9bcab] to-[#b8a88f]">
                  {imovel.foto_capa && (
                    <Image
                      src={imovel.foto_capa}
                      alt={imovel.titulo}
                      fill
                      sizes="(max-width: 480px) 100vw, 440px"
                      className="object-cover"
                      unoptimized={SEM_OTIMIZACAO_IMAGEM}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/5" />
                  {local && (
                    <span className="rotulo-luxo absolute left-3 top-3 bg-gradient-to-r from-gold-dark to-gold px-2.5 py-1 text-white">
                      {local}
                    </span>
                  )}
                </div>
                <div className="px-5 pb-5 pt-4">
                  <h3 className="text-lg text-navy">{imovel.titulo}</h3>
                  {specs && (
                    <p className="mt-0.5 text-[13px] font-light text-slate-500">
                      {specs}
                    </p>
                  )}
                  <p className="mt-3 text-xl font-light text-gold-dark">
                    {formatarPreco(imovel.preco)}
                  </p>
                  <span className="rotulo-luxo mt-3 inline-block text-navy">
                    Ver detalhes →
                  </span>
                </div>
              </a>
            );
          })}

          <a
            href={`${SITE}/imoveis`}
            className="mb-5 block bg-gradient-to-br from-[#0a0a0a] via-[#1c1a17] to-gold-dark p-5 text-white shadow-sm transition hover:-translate-y-1"
          >
            <h3 className="text-lg text-white">Veja todos os imóveis</h3>
            <p className="mt-1 text-[13px] font-light text-white/70">
              Porto de Galinhas, Carneiros, Muro Alto, Tamandaré e Milagres
            </p>
            <span className="rotulo-luxo mt-3 inline-block text-gold-light">
              Abrir o site →
            </span>
          </a>

          <Titulo id="sobre">Sobre mim</Titulo>
          <div className="bg-white p-5 text-sm font-light leading-relaxed shadow-sm">
            <p>
              Há mais de 10 anos ajudo famílias e investidores a encontrar o
              imóvel de praia certo no litoral de Pernambuco.
            </p>
            <p className="mt-3">
              Atendimento com transparência e confiança, do primeiro contato
              até a entrega das chaves.
            </p>
          </div>

          <Titulo>Me acompanhe</Titulo>
          {[
            { href: INSTAGRAM, texto: "Instagram @valdirpereira.imoveis" },
            { href: YOUTUBE, texto: "YouTube: tours completos" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-3 flex items-center justify-between bg-white px-5 py-4 text-navy shadow-sm transition hover:-translate-y-0.5"
            >
              {l.texto} <span className="text-gold">→</span>
            </a>
          ))}

          <footer className="mt-10 text-center text-xs font-light text-slate-500">
            <span className="fio-luxo !mr-0 mb-4 block !w-10 mx-auto" />
            Valdir Pereira · CRECI {CRECI_VALDIR}
            <br />
            Dunna Imóveis de Praia · CRECI 19602-J
          </footer>
        </div>

      </main>
    </div>
  );
}
