import { site } from "@/config/site";

// Marcas de canto inspiradas no retículo de um microscópio de bancada.
const Corner = ({ c }: { c: string }) => <span aria-hidden className={`absolute h-6 w-6 border-accent ${c}`} />;

export default function Hero() {
  return (
    <section id="inicio" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-32 md:grid-cols-[1.1fr_1fr] md:pt-40">
      <div>
        <p className="text-sm text-mute">Assistência técnica em {site.city} - {site.state}</p>
        <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] md:text-7xl">Seu equipamento em boas mãos.</h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-mute">Manutenção especializada em consoles, controles e computadores. Diagnóstico cuidadoso e soluções para seus equipamentos.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#orcamento" className="rounded-lg bg-accent px-6 py-3.5 font-semibold text-ink transition hover:brightness-110">Solicitar orçamento</a>
          <a href="#servicos" className="rounded-lg border border-line px-6 py-3.5 font-semibold transition hover:border-mute">Conhecer serviços</a>
        </div>
      </div>
      <div className="relative aspect-[4/5] p-3 md:aspect-[5/6]">
        <Corner c="left-0 top-0 border-l-2 border-t-2" /><Corner c="right-0 top-0 border-r-2 border-t-2" />
        <Corner c="bottom-0 left-0 border-b-2 border-l-2" /><Corner c="bottom-0 right-0 border-b-2 border-r-2" />
        {site.heroImage ? (
          <img src={site.heroImage} alt="Bancada de manutenção eletrônica" className="h-full w-full rounded-md object-cover grayscale-[30%]" />
        ) : (
          <div className="h-full w-full rounded-md bg-graphite [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:32px_32px]" />
        )}
      </div>
    </section>
  );
}
