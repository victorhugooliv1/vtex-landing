"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";

const INTERVALO = 5000; // tempo de cada imagem (ms)

export default function HeroCarousel() {
  const imgs = site.heroImages.slice(0, 10);
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const toqueX = useRef<number | null>(null);
  const total = imgs.length;
  const ir = (i: number) => setAtual((i + total) % total);

  useEffect(() => {
    if (total < 2 || pausado || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAtual((i) => (i + 1) % total), INTERVALO);
    return () => clearInterval(t);
  }, [total, pausado]);

  if (total === 0)
    return (
      <div className="grid-bg grid h-full w-full place-items-center rounded-md bg-graphite">
        <img src="/marca.png" alt="" className="w-1/2 drop-shadow-[0_0_40px_rgba(28,180,220,0.25)]" />
      </div>
    );

  return (
    <div
      role="region" aria-roledescription="carrossel" aria-label="Fotos da bancada" tabIndex={0}
      className="relative h-full w-full overflow-hidden rounded-md"
      onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)} onBlur={() => setPausado(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") ir(atual + 1); if (e.key === "ArrowLeft") ir(atual - 1); }}
      onTouchStart={(e) => { toqueX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (toqueX.current === null) return;
        const dx = e.changedTouches[0].clientX - toqueX.current;
        if (Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
        toqueX.current = null;
      }}
    >
      {imgs.map((img, i) => (
        <img
          key={img.src} src={img.src} alt={img.alt} aria-hidden={i !== atual}
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover grayscale-[30%] transition-opacity duration-700 ${i === atual ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {total > 1 && (
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
          {imgs.map((img, i) => (
            <button
              key={img.src} onClick={() => ir(i)} aria-label={`Mostrar imagem ${i + 1} de ${total}`} aria-current={i === atual}
              className={`h-1.5 rounded-full transition-all ${i === atual ? "w-7 bg-accent" : "w-3 bg-white/40 hover:bg-cyan"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
