"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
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

  const field = "mt-2 w-full rounded-lg border border-line bg-ink px-4 py-3 outline-none transition focus:border-accent";
  const Err = ({ k }: { k: keyof F }) => err[k] ? <p id={`${k}-e`} className="mt-1.5 text-sm text-red-400">{err[k]}</p> : null;
  const a = (k: keyof F) => ({ id: k, "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${k}-e` : undefined });

  return (
    <section id="orcamento" className="border-t border-line py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Solicite um orçamento</h2>
          <p className="mt-5 max-w-sm leading-relaxed text-mute">Preencha os dados e a mensagem abre pronta no WhatsApp. Se preferir, chame direto.</p>
          <a href={waLink()} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-semibold transition hover:border-accent hover:text-accent">
            <MessageCircle size={18} aria-hidden />Conversar no WhatsApp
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
          <button type="submit" className="rounded-lg bg-accent px-6 py-3.5 font-semibold text-ink transition hover:brightness-110 sm:col-span-2">Enviar pelo WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
