import type { Metadata } from "next";
import Image from "next/image";
import { Outfit } from "next/font/google";
import { MessageCircle, Building2, User, PlayCircle } from "lucide-react";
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
    <h2 id={id} className="rotulo-luxo mb-5 mt-12 scroll-mt-6 text-gold">
      <span className="fio-luxo" />
      {children}
    </h2>
  );

  return (
    <div className={`${outfit.variable} site-luxo`}>
      <main className="scroll-smooth pb-28">
        <header className="relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#1c1a17] to-gold-dark px-6 pb-20 pt-10 text-center text-white">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/25 blur-3xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/dunna-site-branco.png"
            alt="Dunna Imóveis de Praia"
            className="entrada-luxo mx-auto mb-8 h-9 w-auto"
          />
          <div className="entrada-luxo-2 relative mx-auto mb-6 h-40 w-40 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark p-[3px] shadow-[0_0_60px_rgba(184,151,90,0.45)]">
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#0a0a0a]">
            <Image
              src="/valdir/foto.jpg"
              alt="Valdir Pereira"
              fill
              sizes="160px"
              className="object-cover object-[50%_20%]"
              priority
            />
            </div>
          </div>
          <h1 className="entrada-luxo-2 text-3xl text-white">Valdir Pereira</h1>
          <p className="entrada-luxo-3 mt-2 text-sm font-light text-white/70">
            Dunna Imóveis de Praia · Litoral de Pernambuco
          </p>
          <span className="rotulo-luxo entrada-luxo-3 mt-4 inline-block border border-gold/60 px-3 py-1.5 text-gold-light">
            CRECI {CRECI_VALDIR}
          </span>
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

        <nav
          aria-label="Menu rápido"
          className="fixed inset-x-0 bottom-4 z-50 mx-auto flex w-[calc(100%-2rem)] max-w-[440px] items-stretch justify-between gap-1 bg-gradient-to-r from-[#0a0a0a] via-[#1c1a17] to-[#2a2218] p-1.5 shadow-2xl ring-1 ring-gold/40"
        >
          <a
            href={linkWhatsapp(
              numero,
              "Olá Valdir! Vi seu Instagram e quero receber mais informações sobre imóveis de praia."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 flex-col items-center gap-1 bg-gradient-to-r from-gold-dark via-gold to-gold-light px-2 py-2.5 text-white"
          >
            <MessageCircle size={18} />
            <span className="rotulo-luxo !text-[0.6rem]">WhatsApp</span>
          </a>
          <a
            href="#imoveis"
            className="flex flex-1 flex-col items-center gap-1 px-2 py-2.5 text-white/85 transition hover:text-gold-light"
          >
            <Building2 size={18} />
            <span className="rotulo-luxo !text-[0.6rem]">Imóveis</span>
          </a>
          <a
            href={YOUTUBE}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 flex-col items-center gap-1 px-2 py-2.5 text-white/85 transition hover:text-gold-light"
          >
            <PlayCircle size={18} />
            <span className="rotulo-luxo !text-[0.6rem]">YouTube</span>
          </a>
          <a
            href="#sobre"
            className="flex flex-1 flex-col items-center gap-1 px-2 py-2.5 text-white/85 transition hover:text-gold-light"
          >
            <User size={18} />
            <span className="rotulo-luxo !text-[0.6rem]">Sobre</span>
          </a>
        </nav>
      </main>
    </div>
  );
}
