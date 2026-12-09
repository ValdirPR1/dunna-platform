import type { Metadata } from "next";
import Image from "next/image";
import {
  getCorretorPorCreci,
  getImoveisDoCorretor,
} from "@/features/site/services/imoveis.service";
import { SEM_OTIMIZACAO_IMAGEM } from "@/lib/imagemConfig";

// Página do link da bio do Instagram do Valdir. Lê os imóveis direto
// do banco (mesma fonte do site), então preço, fotos e lista sempre
// acompanham o que está cadastrado — atualiza a cada 60 segundos.
export const revalidate = 60;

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

  return (
    <main className="min-h-screen bg-[#F7F3EC] pb-12 text-[#2C2C2A]">
      <header className="rounded-b-[28px] bg-gradient-to-br from-[#1B4B5A] to-[#2A6577] px-5 pb-14 pt-10 text-center text-white">
        <div className="relative mx-auto mb-3.5 h-[104px] w-[104px] overflow-hidden rounded-full border-[3px] border-white/60 bg-[#C9A876]">
          <Image
            src="/valdir/foto.jpg"
            alt="Valdir Pereira"
            fill
            sizes="104px"
            className="object-cover"
            priority
          />
        </div>
        <h1 className="text-[22px] font-bold">Valdir Pereira</h1>
        <p className="mt-1 text-sm opacity-90">
          Dunna Imóveis de Praia
          <br />
          Litoral de Pernambuco
        </p>
        <span className="mt-2.5 inline-block rounded-full bg-white/15 px-3 py-1 text-xs tracking-wider">
          CRECI {CRECI_VALDIR}
        </span>
      </header>

      <div className="mx-auto max-w-[480px] px-[18px]">
        <a
          href={linkWhatsapp(
            numero,
            "Olá Valdir! Vi seu Instagram e quero receber mais informações sobre imóveis de praia."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="relative -mt-7 block rounded-2xl bg-[#25D366] p-4 text-center text-[17px] font-bold text-white shadow-xl"
        >
          Falar com o Valdir no WhatsApp
          <small className="block text-xs font-normal">
            Receba valores, plantas e condições
          </small>
        </a>

        <h2 className="mb-3 mt-8 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#1B4B5A]">
          Imóveis em destaque
        </h2>

        {imoveis.length === 0 && (
          <p className="rounded-2xl bg-white p-4 text-sm text-slate-600 shadow-sm">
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
              className="mb-3.5 block overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-[#1B4B5A] to-[#C9A876]">
                {imovel.foto_capa && (
                  <Image
                    src={imovel.foto_capa}
                    alt={imovel.titulo}
                    fill
                    sizes="(max-width: 480px) 100vw, 444px"
                    className="object-cover"
                    unoptimized={SEM_OTIMIZACAO_IMAGEM}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-xs font-semibold text-white [text-shadow:0_1px_4px_rgba(0,0,0,.5)]">
                  {local}
                </span>
              </div>
              <div className="px-4 pb-4 pt-3.5">
                <h3 className="text-base font-semibold text-[#1B4B5A]">
                  {imovel.titulo}
                </h3>
                {specs && <p className="mt-0.5 text-[13px] text-slate-600">{specs}</p>}
                <p className="mt-2 font-bold">{formatarPreco(imovel.preco)}</p>
                <span className="mt-2.5 inline-block text-[13px] font-bold text-[#128C4B]">
                  Ver detalhes →
                </span>
              </div>
            </a>
          );
        })}

        <a
          href={`${SITE}/imoveis`}
          className="mb-3.5 block rounded-2xl bg-white p-4 shadow-sm"
        >
          <h3 className="text-base font-semibold text-[#1B4B5A]">
            Veja todos os imóveis
          </h3>
          <p className="mt-0.5 text-[13px] text-slate-600">
            Porto de Galinhas, Carneiros, Muro Alto, Tamandaré e Milagres
          </p>
          <span className="mt-2 inline-block text-[13px] font-bold text-[#1B4B5A]">
            Abrir o site →
          </span>
        </a>

        <h2 className="mb-3 mt-8 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#1B4B5A]">
          Sobre mim
        </h2>
        <div className="rounded-2xl bg-white p-[18px] text-sm shadow-sm">
          <p>
            Há mais de 10 anos ajudo famílias e investidores a encontrar o
            imóvel de praia certo no litoral de Pernambuco.
          </p>
          <p className="mt-2.5">
            Atendimento com transparência e confiança, do primeiro contato até
            a entrega das chaves.
          </p>
        </div>

        <h2 className="mb-3 mt-8 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#1B4B5A]">
          Me acompanhe
        </h2>
        {[
          { href: INSTAGRAM, texto: "Instagram @valdirpereira.imoveis" },
          { href: YOUTUBE, texto: "YouTube: tours completos" },
        ].map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 flex items-center justify-between rounded-[14px] bg-white px-4 py-3.5 font-semibold text-[#1B4B5A] shadow-sm"
          >
            {l.texto} <span className="text-[#C9A876]">→</span>
          </a>
        ))}

        <footer className="mt-8 text-center text-xs text-slate-500">
          Valdir Pereira · CRECI {CRECI_VALDIR}
          <br />
          Dunna Imóveis de Praia · CRECI 19602-J
        </footer>
      </div>
    </main>
  );
}
