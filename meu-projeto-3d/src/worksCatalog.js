const desenhosTrabalho = Array.from({ length: 605 }, (_, i) => {
  const num = i + 1;
  return {
    type: 'image',
    thumb: `/trabalhos/trabalho/thumbs/travail-${num}.webp`,
    src: `/trabalhos/trabalho/full/travail-${num}.webp`,
    alt: `Trabalho - ${num} / 605`,
  };
});


export const CATALOGO_TRABALHOS = {
  "lar-partido": {
    id: "item1",
    key: "larPartido",
    slug: "lar-partido",
    media: [
      { type: "image", src: "/trabalhos/lar-partido/LP-01.jpg" },
      { type: "image", src: "/trabalhos/lar-partido/LP-02.jpg" },
      { type: "image", src: "/trabalhos/lar-partido/LP-03.jpg" },
      { type: "image", src: "/trabalhos/lar-partido/LP-04.jpg" },
      { type: "image", src: "/trabalhos/lar-partido/LP-05.jpg" },
    ],
  },
  'travail': {
    id: 'item2',
    key: 'travail',
    slug: 'travail',
    media: desenhosTrabalho,
  },
};

// Lista ordenada para gerar o menu dropdown automaticamente
export const LISTA_TRABALHOS = [
  { id: "item1", slug: "lar-partido" },
  { id: "item2", slug: "travail" },
  { id: "item3", slug: "in-the-cage" },
  { id: "item4", slug: "traces" },
  { id: "item5", slug: "chinaskee" },
  { id: "item6", slug: "a-bras-ouverts" },
  { id: "item7", slug: "rosa-dos-ventos" },
  { id: "item8", slug: "imposto-sobre-a-alma" },
  { id: "item9", slug: "afixado" },
  { id: "item10", slug: "metroville" },
  { id: "item11", slug: "ben-patterson" },
  { id: "item12", slug: "re-cycle" },
  { id: "item13", slug: "une-montagne-qui-dort" },
  { id: "item14", slug: "interior-sem-fronteiras" },
  { id: "item15", slug: "charogne" },
  { id: "item16", slug: "keep-walking" },
];
