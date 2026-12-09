import { site } from "@/config/site";

// Marcas de canto inspiradas no retículo de um microscópio de bancada.
const Corner = ({ c }: { c: string }) => <span aria-hidden className={`absolute h-8 w-8 ${c}`} />;

export default function Hero() {
  return (
    <section id="inicio" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-32 md:grid-cols-[1.1fr_1fr] md:pt-40">
      <div>
        <p className="text-sm text-mute">{site.tagline} em {site.city} - {site.state}</p>
        <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-[-0.035em] md:text-7xl">Seu equipamento em boas mãos.</h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-mute">Manutenção especializada em consoles, controles e computadores. Diagnóstico cuidadoso e soluções para seus equipamentos.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#orcamento" className="chamfer bg-accent px-6 py-3.5 font-semibold text-ink transition hover:bg-cyan">Solicitar orçamento</a>
          <a href="#servicos" className="chamfer border border-line bg-graphite px-6 py-3.5 font-semibold transition hover:text-cyan">Conhecer serviços</a>
        </div>
      </div>
      <div className="relative aspect-[4/5] p-3 md:aspect-[5/6]">
        <Corner c="left-0 top-0 border-l-2 border-t-2 border-accent" /><Corner c="right-0 top-0 border-r-2 border-t-2 border-cyan" />
        <Corner c="bottom-0 left-0 border-b-2 border-l-2 border-cyan" /><Corner c="bottom-0 right-0 border-b-2 border-r-2 border-accent" />
        {site.heroImage ? (
          <img src={site.heroImage} alt="Bancada de manutenção eletrônica" className="h-full w-full rounded-md object-cover grayscale-[30%]" />
        ) : (
          <div className="grid-bg grid h-full w-full place-items-center rounded-md bg-graphite"><img src="/marca.png" alt="" className="w-1/2 drop-shadow-[0_0_40px_rgba(28,180,220,0.25)]" /></div>
        )}
      </div>
    </section>
  );
}
