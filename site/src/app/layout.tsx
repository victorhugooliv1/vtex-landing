import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/config/site";

const desc = `Manutenção de consoles, controles e computadores em ${site.city} - ${site.state}. Correção de drift, analógicos Hall Effect, limpeza, diagnóstico e microssoldagem.`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Assistência técnica de consoles, controles e PCs em ${site.city}`,
  description: desc,
  openGraph: { title: `${site.name} | ${site.tagline}`, description: desc, locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "LocalBusiness", name: site.name, description: desc,
    areaServed: `${site.city} - ${site.state}`, address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.state, addressCountry: "BR" } };
  return (
    <html lang="pt-BR">
      <body className="font-sans">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
