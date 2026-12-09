import { site } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
export default function Footer() {
  return (
    <footer className="border-t border-line py-12 text-sm text-mute">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:justify-between">
        <div><p className="font-bold text-white">{site.name}</p><p className="mt-2">{site.city} - {site.state}</p></div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-6">{site.nav.map(([l, h]) => <a key={h} href={h} className="hover:text-white">{l}</a>)}</nav>
        <div className="flex gap-6">
          <a href={waLink()} target="_blank" rel="noopener" className="hover:text-white">WhatsApp</a>
          <a href={site.instagram} target="_blank" rel="noopener" className="hover:text-white">Instagram</a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-5">© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
    </footer>
  );
}
