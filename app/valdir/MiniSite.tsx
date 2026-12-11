import Image from "next/image";
import { Outfit } from "next/font/google";
import { Building2, User, PlayCircle } from "lucide-react";
import "../site/site.css";
import {
  getCorretorPorCreci,
  getCorretorPorNome,
  getImoveisDoCorretor,
  getImoveisMinisite,
} from "@/features/site/services/imoveis.service";
import CarrosselFotos from "./CarrosselFotos";

// Página do link da bio do Instagram do Valdir. Lê os imóveis direto
// do banco (mesma fonte do site), então preço, fotos e lista sempre
// acompanham o que está cadastrado — atualiza a cada 60 segundos.
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

const INSTAGRAM_DUNNA = "https://www.instagram.com/dunnaimoveisdepraia/";
const SITE = "/site";

export type MiniSiteConfig = {
  nome: string;
  primeiroNome: string;
  // Como achar o corretor no cadastro: por CRECI ou por nome
  buscaCreci?: string;
  buscaNome?: string;
  // Coluna booleana da tabela imoveis que marca os imóveis do mini site
  campoMarcacao: "mostrar_minisite_valdir" | "mostrar_minisite_ednaldo";
  creciRotulo?: string; // se vazio, usa o CRECI do cadastro
  whatsappPadrao: string;
  whatsapp?: string; // se informado, tem prioridade sobre o telefone do cadastro
  fotoHero?: string; // se vazio, usa a foto do cadastro
  instagram?: { url: string; texto: string };
  youtube?: string;
  sobre: string[];
};

function formatarPreco(valor: number) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function soDigitos(telefone: string | null | undefined, padrao: string) {
  const d = (telefone ?? "").replace(/\D/g, "");
  if (!d) return padrao;
  return d.startsWith("55") ? d : `55${d}`;
}

function linkWhatsapp(numero: string, texto: string) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

export default async function MiniSite({ config }: { config: MiniSiteConfig }) {
  const corretor = config.buscaCreci
    ? await getCorretorPorCreci(config.buscaCreci)
    : config.buscaNome
      ? await getCorretorPorNome(config.buscaNome)
      : null;
  // Prioridade: imóveis marcados no CRM para o mini site; se não houver
  // nenhum marcado, mostra os do corretor.
  const marcados = await getImoveisMinisite(config.campoMarcacao, 12);
  const imoveis =
    marcados.length > 0
      ? marcados
      : corretor
        ? await getImoveisDoCorretor(corretor.id, 8)
        : [];
  const numero = config.whatsapp ?? soDigitos(corretor?.telefone, config.whatsappPadrao);
  const fotoHero = config.fotoHero ?? corretor?.foto ?? null;
  const creciRotulo = config.creciRotulo ?? (corretor?.creci ? `CRECI ${corretor.creci}` : "");
  const { nome, primeiroNome } = config;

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
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{history.scrollRestoration='manual';if(location.hash){history.replaceState(null,'',location.pathname+location.search)}window.scrollTo(0,0)}catch(e){}",
        }}
      />
      <style>{`
        html{scroll-behavior:smooth}
        @keyframes zap-balanca{0%,60%,100%{transform:rotate(0)}5%{transform:rotate(-16deg)}10%{transform:rotate(14deg)}15%{transform:rotate(-12deg)}20%{transform:rotate(10deg)}25%{transform:rotate(-6deg)}30%{transform:rotate(0)}}
        @keyframes zap-pulso{0%{box-shadow:0 0 0 0 rgba(217,191,139,.55)}70%{box-shadow:0 0 0 16px rgba(217,191,139,0)}100%{box-shadow:0 0 0 0 rgba(217,191,139,0)}}
        .zap-icone{animation:zap-balanca 3.2s ease-in-out infinite;transform-origin:50% 60%}
        .zap-botao{animation:zap-pulso 2.4s ease-out infinite}
        @media (prefers-reduced-motion:reduce){.zap-icone,.zap-botao{animation:none}}
      `}</style>
      <main className="pb-12">
        <header className="relative isolate overflow-hidden bg-[#0a0a0a] text-center text-white">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] sm:aspect-[5/6]">
            {fotoHero && (
              <Image
                src={fotoHero}
                alt={nome}
                fill
                sizes="(max-width: 560px) 100vw, 560px"
                className="object-cover object-[50%_15%]"
                priority
              />
            )}
            {/* tinge dourado sobre a foto + degradê para o preto embaixo */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold/30 via-transparent to-[#0a0a0a]/40 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/55 via-35% to-transparent to-65%" />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0a0a0a]/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gold-dark/40 to-transparent" />


            <div className="absolute inset-x-0 bottom-0 px-6 pb-14">
              <h1 className="entrada-luxo-2 text-4xl text-white">
                {nome}
              </h1>
              <p className="entrada-luxo-3 mt-2 text-sm font-light text-white/80">
                Imóveis de Praia
                <br />
                Litoral de Pernambuco e Alagoas
              </p>
              {creciRotulo && (
                <span className="rotulo-luxo entrada-luxo-3 mt-4 inline-block border border-gold/70 px-3 py-1.5 text-gold-light">
                  {creciRotulo}
                </span>
              )}
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[480px] px-5">
          <a
            href={linkWhatsapp(
              numero,
              `Olá ${primeiroNome}! Vi seu Instagram e quero receber mais informações sobre imóveis de praia.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="zap-botao relative -mt-8 flex items-center justify-center gap-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light px-4 py-4 text-white shadow-xl transition hover:brightness-110"
          >
            <svg
              viewBox="0 0 24 24"
              width="34"
              height="34"
              fill="currentColor"
              aria-hidden="true"
              className="zap-icone shrink-0"
            >
              <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.22-.36a9.43 9.43 0 0 1-1.45-5.04c0-5.21 4.24-9.45 9.46-9.45 2.52 0 4.9.98 6.68 2.77a9.4 9.4 0 0 1 2.76 6.69c0 5.21-4.24 9.46-9.43 9.46zM20.52 3.45A11.35 11.35 0 0 0 12.05 0C5.78 0 .68 5.1.68 11.37c0 2 .52 3.96 1.52 5.69L.57 23l6.08-1.6a11.36 11.36 0 0 0 5.4 1.38h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.05z" />
            </svg>
            <span className="text-left">
              <span className="rotulo-luxo block">
                Falar com o {primeiroNome} no WhatsApp
              </span>
              <small className="mt-1 block text-xs font-light text-white/90">
                Receba valores, plantas e condições
              </small>
            </span>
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
              className="flex flex-1 items-center justify-center gap-2 border-l border-gold/20 px-2 py-3.5 text-white/85 transition hover:text-gold-light"
            >
              <User size={16} />
              <span className="rotulo-luxo !text-[0.65rem]">Sobre</span>
            </a>
            {config.youtube && (
              <a
                href={config.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 border-l border-gold/20 px-2 py-3.5 text-white/85 transition hover:text-gold-light"
              >
                <PlayCircle size={16} />
                <span className="rotulo-luxo !text-[0.65rem]">YouTube</span>
              </a>
            )}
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

            const href = `/site/imoveis/${imovel.slug}`;
            // capa primeiro, depois outras fotos (sem repetir), até 3
            const fotosCard = [
              ...new Set(
                [imovel.foto_capa, ...(imovel.fotos ?? [])].filter(
                  (f): f is string => !!f
                )
              ),
            ].slice(0, 3);

            return (
              <div
                key={imovel.id}
                className="mb-5 overflow-hidden bg-white shadow-sm transition hover:shadow-md"
              >
                <CarrosselFotos
                  fotos={fotosCard}
                  titulo={imovel.titulo}
                  href={href}
                  local={local}
                />
                <a href={href} className="block px-5 pb-5 pt-4">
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
                </a>
              </div>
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
            {config.sobre.map((t, k) => (
              <p key={k} className={k > 0 ? "mt-3" : ""}>
                {t}
              </p>
            ))}
          </div>

          <Titulo>Me acompanhe</Titulo>
          {[
            config.instagram
              ? { href: config.instagram.url, texto: config.instagram.texto }
              : null,
            { href: INSTAGRAM_DUNNA, texto: "Instagram @dunnaimoveisdepraia" },
            config.youtube
              ? { href: config.youtube, texto: "YouTube: tours completos" }
              : null,
          ]
            .filter((l): l is { href: string; texto: string } => !!l)
            .map((l) => (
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
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo/dunna-site-recortado.png"
              alt="Dunna Imóveis de Praia"
              className="mx-auto mb-4 h-10 w-auto"
            />
            <span className="fio-luxo !mr-0 mb-4 block !w-10 mx-auto" />
            {nome}{creciRotulo ? ` · ${creciRotulo}` : ""}
            <br />
            Dunna Imóveis de Praia · CRECI 19602-J
          </footer>
        </div>

      </main>
    </div>
  );
}
