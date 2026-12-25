"use client";

import { useEffect, useState } from "react";
import { Jost } from "next/font/google";

// A logo usa Futura (média). Futura é paga e não existe no Google Fonts,
// então usamos a própria Futura quando o aparelho tem (Mac, iPhone, iPad)
// e Jost, a gêmea gratuita, nos demais (Windows, Android).
const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

// Abertura da home: cortina escura com o símbolo da Dunna entrando camada
// por camada (base grafite, traço dourado, arco), e depois a cortina se
// abre revelando o vídeo da praia. Aparece só na primeira visita de cada
// sessão e tem botão de pular. Estilos em app/site/site.css (.intro-*).
const CHAVE = "dunna-intro-vista";
const DURACAO_MS = 8400;

export default function IntroLogo() {
  const [fase, setFase] = useState<"oculta" | "ativa" | "saindo">("oculta");

  useEffect(() => {
    let jaVista = false;
    try {
      jaVista = sessionStorage.getItem(CHAVE) === "1";
    } catch {
      jaVista = true;
    }
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (jaVista || reduzir) return;

    try {
      sessionStorage.setItem(CHAVE, "1");
    } catch {}

    setFase("ativa");
    document.body.style.overflow = "hidden";

    const sair = setTimeout(() => setFase("saindo"), DURACAO_MS - 900);
    const fim = setTimeout(() => {
      setFase("oculta");
      document.body.style.overflow = "";
    }, DURACAO_MS);

    return () => {
      clearTimeout(sair);
      clearTimeout(fim);
      document.body.style.overflow = "";
    };
  }, []);

  function pular() {
    setFase("oculta");
    document.body.style.overflow = "";
  }

  if (fase === "oculta") return null;

  return (
    <div
      className={`intro-cortina ${fase === "saindo" ? "intro-saindo" : ""}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 365 405"
        className="intro-simbolo"
        role="img"
        aria-label="Dunna"
      >
        <path className="intro-camada intro-c1" fill="#ffffff" d="M2.0 167.2 L2.0 219.0 L4.2 225.5 L10.0 234.0 L22.2 244.5 L170.2 357.5 L179.8 361.8 L189.0 360.8 L195.5 357.5 L328.5 257.5 L335.8 250.5 L339.5 245.5 L343.8 237.0 L346.8 226.0 L346.2 169.0 L344.0 172.8 L343.0 178.0 L334.8 192.5 L330.0 198.5 L317.5 209.8 L195.5 301.8 L188.0 306.0 L178.8 306.0 L171.2 301.8 L61.2 218.8 L22.2 187.8 L13.8 179.5 L3.0 166.8Z" />
        <path className="intro-camada intro-c2" fill="#ffffff" d="M1.0 68.8 L1.0 80.0 L2.0 81.8 L2.0 111.0 L3.2 115.5 L9.2 124.5 L23.2 136.5 L44.5 152.0 L49.2 156.5 L74.5 175.0 L104.2 198.5 L120.5 210.0 L174.2 251.5 L182.8 254.8 L189.0 253.8 L195.5 250.5 L202.2 245.0 L205.5 243.5 L221.2 231.0 L329.5 151.5 L339.5 141.5 L343.8 134.0 L346.8 125.0 L346.8 82.8 L347.8 81.0 L347.8 75.8 L346.8 74.0 L346.2 68.0 L333.8 87.5 L316.5 104.8 L194.5 194.8 L186.0 199.0 L182.8 199.0 L176.2 195.8 L107.2 143.8 L68.5 113.2 L35.2 88.8 L3.0 62.8 L2.0 63.2 L2.0 67.0Z" />
        <path className="intro-camada intro-c3" fill="#ffffff" d="M82.0 52.8 L83.2 56.5 L85.2 58.8 L117.2 84.5 L120.5 82.8 L131.2 71.0 L143.2 62.0 L157.8 54.8 L171.8 50.8 L187.0 49.8 L188.8 50.8 L197.0 50.8 L212.0 54.8 L227.5 63.0 L244.5 76.8 L255.8 88.8 L258.0 88.8 L260.5 86.8 L264.8 81.2 L279.8 66.0 L279.8 60.8 L273.5 51.2 L266.8 43.2 L252.5 29.0 L238.5 18.2 L222.0 9.0 L211.0 5.0 L198.0 2.0 L182.8 2.0 L181.5 1.2 L179.0 2.0 L166.8 2.0 L165.0 3.0 L156.8 4.0 L141.8 9.0 L130.2 14.2 L114.2 24.2 L99.2 36.0Z" />
      </svg>

      <p
        className="intro-nome"
        style={{ fontFamily: `Futura, "Futura PT", ${jost.style.fontFamily}, sans-serif` }}
      >
        {"DUNNA".split("").map((letra, i) => (
          <span key={i} style={{ animationDelay: `${3.2 + i * 0.28}s` }}>
            {letra}
          </span>
        ))}
      </p>

      <p
        className="intro-legenda"
        style={{ fontFamily: `Futura, "Futura PT", ${jost.style.fontFamily}, sans-serif` }}
      >Imóveis de praia</p>

      <button type="button" onClick={pular} className="intro-pular">
        Pular
      </button>
    </div>
  );
}
