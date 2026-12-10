"use client";
import { useState } from "react";
import { waLink } from "@/lib/whatsapp";

const types = ["Console", "Controle", "Computador", "Outro"];
type F = { nome: string; telefone: string; tipo: string; modelo: string; problema: string };
const empty: F = { nome: "", telefone: "", tipo: "", modelo: "", problema: "" };

export default function QuoteForm() {
  const [f, setF] = useState<F>(empty);
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({});
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n: typeof err = {};
    if (f.nome.trim().length < 2) n.nome = "Informe seu nome.";
    if (f.telefone.replace(/\D/g, "").length < 10) n.telefone = "Informe um telefone com DDD.";
    if (!f.tipo) n.tipo = "Escolha o tipo de equipamento.";
    if (f.problema.trim().length < 5) n.problema = "Descreva o problema.";
    setErr(n);
    if (Object.keys(n).length) return;
    const msg = `Olá! Gostaria de um orçamento.\n\n*Nome:* ${f.nome}\n*Telefone:* ${f.telefone}\n*Equipamento:* ${f.tipo}\n*Marca/modelo:* ${f.modelo || "Não informado"}\n*Problema:* ${f.problema}`;
    window.open(waLink(msg), "_blank", "noopener");
  };

  const field = "mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 outline-none transition focus:border-cyan";
  const Err = ({ k }: { k: keyof F }) => err[k] ? <p id={`${k}-e`} className="mt-1.5 text-sm text-red-400">{err[k]}</p> : null;
  const a = (k: keyof F) => ({ id: k, "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${k}-e` : undefined });

  return (
    <section id="orcamento" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Solicite um orçamento</h2>
          <p className="mt-5 max-w-sm leading-relaxed text-mute">Preencha os dados e a mensagem abre pronta no WhatsApp. Se preferir, chame direto.</p>
          <a href={waLink()} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-semibold transition hover:border-cyan hover:text-cyan">
            {/* Ícone oficial do WhatsApp */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.16c-1.47 0-2.93-.39-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 4.54 0 8.23 3.69 8.23 8.23s-3.69 8.25-8.23 8.25zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.23-.17-.48-.29z"/>
            </svg>
            Conversar no WhatsApp
          </a>
        </div>
        <form onSubmit={submit} noValidate className="grid gap-5 rounded-xl border border-line bg-graphite p-6 sm:grid-cols-2 md:p-8">
          <label className="text-sm">Nome *<input {...a("nome")} value={f.nome} onChange={set("nome")} autoComplete="name" className={field} /><Err k="nome" /></label>
          <label className="text-sm">Telefone / WhatsApp *<input {...a("telefone")} type="tel" value={f.telefone} onChange={set("telefone")} autoComplete="tel" placeholder="(34) 9 0000-0000" className={field} /><Err k="telefone" /></label>
          <label className="text-sm">Tipo de equipamento *
            <select {...a("tipo")} value={f.tipo} onChange={set("tipo")} className={field}><option value="">Selecione</option>{types.map((t) => <option key={t}>{t}</option>)}</select><Err k="tipo" />
          </label>
          <label className="text-sm">Marca e modelo<input {...a("modelo")} value={f.modelo} onChange={set("modelo")} placeholder="Ex.: DualSense, PS5" className={field} /></label>
          <label className="text-sm sm:col-span-2">Descrição do problema *<textarea {...a("problema")} rows={4} value={f.problema} onChange={set("problema")} className={field} /><Err k="problema" /></label>
          <button type="submit" className="chamfer bg-accent px-6 py-3.5 font-semibold text-ink transition hover:bg-cyan sm:col-span-2">Enviar pelo WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
