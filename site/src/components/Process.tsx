const steps = ["Entre em contato e explique o problema.", "Realizamos uma avaliação do equipamento.", "Você recebe o orçamento.", "Após sua aprovação, realizamos o reparo."];
export default function Process() {
  return (
    <section id="processo" aria-labelledby="processo-titulo" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="processo-titulo" className="text-3xl font-bold tracking-tight md:text-5xl">Como funciona</h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <li key={s} className="border-t border-line pt-5">
              <span className="text-4xl font-extrabold text-accent tabular-nums">{i + 1}</span>
              <p className="mt-3 text-lg leading-snug">{s}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
