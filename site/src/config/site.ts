// Todas as informações comerciais ficam aqui.
export const site = {
  name: "VTX Tech",
  tagline: "Assistência Técnica & Games",
  whatsapp: "5534997672251", // DDI + DDD + número, só dígitos
  // Formato E.164 para schema.org (telefone com +)
  telephone: "+55 34 99767-2251",
  instagram: "https://instagram.com/vtxtechg",
  instagramHandle: "@vtxtechg",
  city: "Uberlândia",
  state: "MG",
  url: "https://vtxtechudi.com.br",
  // Carrossel do topo: até 10 imagens, colocadas na pasta /public.
  // Vazio = mostra o X da marca sobre a grade.
  heroImages: [
    { src: "/troca_de_analogicos.jpg", alt: "Técnico realizando troca de analógicos de controle em Uberlândia" },
    { src: "/montagem_de_computadores.jpg", alt: "Montagem de computador personalizado na VTX Tech em Uberlândia" },
    { src: "/limpeza_e_manutencao_de_consoles.jpg", alt: "Limpeza e manutenção de console em bancada técnica em Uberlândia" },
    { src: "/formatacao_de_computadores.jpg", alt: "Formatação e configuração de computador na VTX Tech" },
    { src: "/troca_de_metal_liquido.jpg", alt: "Troca de pasta/metal líquido em console para reduzir superaquecimento" },
    { src: "/limpeza_de_computadores.jpg", alt: "Limpeza interna de computador com remoção de poeira em Uberlândia" },
  ] as { src: string; alt: string }[],
  nav: [
    ["Serviços", "#servicos"],
    ["Diferenciais", "#diferenciais"],
    ["Como funciona", "#processo"],
    ["Orçamento", "#orcamento"],
  ] as const,
};
