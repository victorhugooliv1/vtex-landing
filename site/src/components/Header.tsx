"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" aria-label={`${site.name} — início`}><img src="/logo.png" alt={site.name} className="h-9 w-auto" /></a>
        <nav aria-label="Principal" className="hidden gap-8 text-sm text-mute md:flex">
          {site.nav.map(([l, h]) => <a key={h} href={h} className="transition-colors hover:text-white">{l}</a>)}
        </nav>
        <button className="-mr-2 p-2 md:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav aria-label="Menu móvel" className="flex flex-col border-t border-line px-5 py-3 md:hidden">
          {site.nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 text-lg">{l}</a>)}
        </nav>
      )}
    </header>
  );
}
