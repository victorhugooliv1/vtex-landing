import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site } from "@/config/site";

const title = `${site.name} | Assistência técnica de consoles, controles e PCs em ${site.city}`;
const desc = `Manutenção especializada em consoles, controles e computadores em ${site.city} - ${site.state}. Correção de drift, analógicos Hall Effect, limpeza, diagnóstico e microssoldagem. Atendimento direto com quem faz o reparo.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: desc,
  keywords: [
    "assistência técnica consoles Uberlândia",
    "conserto controle PS5 Uberlândia",
    "correção drift controle",
    "analógico Hall Effect TMR",
    "manutenção computador Uberlândia",
    "formatação computador Uberlândia",
    "limpeza console PS5 Xbox",
    "microssoldagem Uberlândia",
    "reparo eletrônico Uberlândia",
    "VTX Tech",
  ],
  authors: [{ name: site.name, url: site.url }],
  robots: { index: true, follow: true },
  alternates: { canonical: site.url },
  openGraph: {
    title,
    description: desc,
    url: site.url,
    siteName: site.name,
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: `${site.name} — Assistência técnica em ${site.city}` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: desc,
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: desc,
    url: site.url,
    telephone: site.telephone,
    sameAs: [site.instagram],
    areaServed: { "@type": "City", name: site.city },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: "BR",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços de assistência técnica",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Manutenção e limpeza de consoles" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Correção de drift e troca de analógicos Hall Effect" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Manutenção e montagem de computadores" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Microssoldagem e reparo eletrônico" } },
      ],
    },
  };

  return (
    <html lang="pt-BR">
      <head>
        {/* Preload da primeira imagem do hero para melhorar LCP */}
        <link rel="preload" as="image" href="/troca_de_analogicos.jpg" />
      </head>
      <body className="font-sans">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
