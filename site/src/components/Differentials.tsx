const items = [
  ["Atendimento direto", "Você fala com quem vai abrir e consertar o seu equipamento."],
  ["Orçamento transparente", "Explicamos o defeito encontrado e o que será feito antes de qualquer cobrança."],
  ["Diagnóstico cuidadoso", "Investigamos a causa do problema, não só o sintoma."],
  ["Qualidade no serviço", "Trabalho feito com atenção aos detalhes, do primeiro ao último parafuso."],
];
export default function Differentials() {
  return (
    <section id="diferenciais" aria-label="Nossos diferenciais" className="bg-graphite py-24 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([t, d]) => (
          <div key={t} className="border-l-2 border-cyan/80 pl-5">
            <h3 className="font-semibold">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
