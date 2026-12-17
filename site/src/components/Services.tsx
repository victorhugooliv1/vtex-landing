import { Gamepad2, Joystick, Monitor, Cpu } from "lucide-react";

const groups = [
  { icon: Gamepad2, title: "Consoles", items: ["Limpeza e manutenção preventiva", "Diagnóstico de defeitos", "Reparo eletrônico", "Problemas de superaquecimento"] },
  { icon: Joystick, title: "Controles", items: ["Correção de drift", "Substituição de analógicos", "Instalação de analógicos Hall Effect e TMR", "Reparos em botões e conectores"] },
  { icon: Monitor, title: "Computadores", items: ["Manutenção preventiva e corretiva", "Montagem e configuração", "Diagnóstico de hardware", "Limpeza e organização interna"] },
  { icon: Cpu, title: "Eletrônica", items: ["Microssoldagem", "Dessoldagem e substituição de componentes", "Diagnóstico de placas eletrônicas"] },
];

export default function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="servicos-titulo" className="max-w-xl text-3xl font-bold tracking-tight md:text-5xl">Serviços de assistência técnica em Uberlândia</h2>
        <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {groups.map(({ icon: Icon, title, items }) => (
            <div key={title} className="border-t border-line pt-6">
              <h3 className="flex items-center gap-3 text-xl font-semibold"><Icon size={20} className="text-cyan" aria-hidden />{title}</h3>
              <ul className="mt-5 space-y-2.5 text-mute list-disc list-inside">{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
