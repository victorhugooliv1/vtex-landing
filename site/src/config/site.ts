// Todas as informações comerciais ficam aqui.
export const site = {
  name: "VTX Tech",
  tagline: "Assistência Técnica & Games",
  whatsapp: "5534900000000", // DDI + DDD + número, só dígitos
  instagram: "https://instagram.com/vtxtech.oficial",
  instagramHandle: "@vtxtech.oficial",
  city: "Uberlândia",
  state: "MG",
  url: "https://seudominio.com.br",
  // Carrossel do topo: até 10 imagens, colocadas na pasta /public.
  // Vazio = mostra o X da marca sobre a grade.
  heroImages: [
    { src: "/Manutenção de Consoles_quadrado.jpg", alt: "Manutenção de Consoles" },
    { src: "/Troca de Analogico_quadrado.jpg", alt: "Troca de Analogico" },
    { src: "/Troca de Metal Liquido_quadrado.jpg", alt: "Troca de Metal Liquido" },
    // { src: "/bancada-2.jpg", alt: "Montagem de computador" },
  ] as { src: string; alt: string }[],
  nav: [
    ["Serviços", "#servicos"],
    ["Diferenciais", "#diferenciais"],
    ["Como funciona", "#processo"],
    ["Orçamento", "#orcamento"],
  ] as const,
};
