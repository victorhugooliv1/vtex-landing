// Todas as informações comerciais ficam aqui.
export const site = {
  name: "VTX Tech",
  tagline: "Assistência Técnica & Games",
  whatsapp: "5534997672251", // DDI + DDD + número, só dígitos
  instagram: "https://instagram.com/vtxtech.oficial",
  instagramHandle: "@vtxtech.oficial",
  city: "Uberlândia",
  state: "MG",
  url: "https://vtxtechudi.com.br",
  // Carrossel do topo: até 10 imagens, colocadas na pasta /public.
  // Vazio = mostra o X da marca sobre a grade.
  heroImages: [
    { src: "/troca_de_analogicos.jpg", alt: "Troca de Analogicos" },
    { src: "/montagem_de_computadores.jpg", alt: "Montagem de Computadores" },
    { src: "/limpeza_e_manutencao_de_consoles.jpg", alt: "Limpeza e Manutenção de Consoles" },
    { src: "/formatacao_de_computadores.jpg", alt: "Formatação de Computadores" },
    { src: "/troca_de_metal_liquido.jpg", alt: "Troca de Metal Líquido" },
    { src: "/limpeza_de_computadores.jpg", alt: "Limpeza de Computadores" },
  ] as { src: string; alt: string }[],
  nav: [
    ["Serviços", "#servicos"],
    ["Diferenciais", "#diferenciais"],
    ["Como funciona", "#processo"],
    ["Orçamento", "#orcamento"],
  ] as const,
};
