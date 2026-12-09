"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { SEM_OTIMIZACAO_IMAGEM } from "@/lib/imagemConfig";

// Galeria deslizante do card: o visitante passa o dedo para ver algumas
// fotos e, depois da última, aparece o "Ver mais no site".
export default function CarrosselFotos({
  fotos,
  titulo,
  href,
  local,
}: {
  fotos: string[];
  titulo: string;
  href: string;
  local?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ativo, setAtivo] = useState(0);
  const total = fotos.length + 1; // +1 = slide "ver mais"

  function aoRolar() {
    const el = ref.current;
    if (!el) return;
    setAtivo(Math.round(el.scrollLeft / el.clientWidth));
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#d9cfc2] via-[#c9bcab] to-[#b8a88f]">
      <div
        ref={ref}
        onScroll={aoRolar}
        className="flex h-full w-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {fotos.map((src, i) => (
          <a
            key={src}
            href={href}
            className="relative h-full w-full shrink-0 snap-center"
          >
            <Image
              src={src}
              alt={`${titulo} - foto ${i + 1}`}
              fill
              sizes="(max-width: 480px) 100vw, 440px"
              className="object-cover"
              unoptimized={SEM_OTIMIZACAO_IMAGEM}
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/5" />
          </a>
        ))}

        <a
          href={href}
          className="flex h-full w-full shrink-0 snap-center flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0a0a0a] via-[#1c1a17] to-gold-dark text-center text-white"
        >
          <span className="fio-luxo !mr-0 !w-10" />
          <span className="rotulo-luxo">Ver mais fotos no site</span>
          <span className="text-2xl text-gold-light">→</span>
        </a>
      </div>

      {local && ativo < fotos.length && (
        <span className="rotulo-luxo pointer-events-none absolute left-3 top-3 bg-gradient-to-r from-gold-dark to-gold px-2.5 py-1 text-white">
          {local}
        </span>
      )}

      {total > 1 && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === ativo ? "w-5 bg-white" : "w-1.5 bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
