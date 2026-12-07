const desenhosTrabalho = Array.from({ length: 605 }, (_, i) => {
  const num = i + 1;
  return {
    type: "image",
    thumb: `/trabalhos/trabalho/thumbs/travail-${num}.webp`,
    src: `/trabalhos/trabalho/full/travail-${num}.webp`,
    alt: `Trabalho - ${num} / 605`,
  };
});
const desenhosTraces = Array.from({ length: 95 }, (_, i) => {
  const num = i + 1;
  return {
    type: "image",
    thumb: `/trabalhos/traces/thumbs/traces-${num}.webp`,
    src: `/trabalhos/traces/full/traces-${num}.webp`,
    alt: `Traces - ${num} / 95`,
  };
});
const fotosImposition = Array.from({ length: 40 }, (_, i) => {
  const num = i + 1;
  return {
    type: "image",
    thumb: `/trabalhos/imposition/thumbs/imposition-${num}.webp`,
    src: `/trabalhos/imposition/full/imposition-${num}.webp`,
    alt: `Imposition - ${num} / 40`,
  };
});
const fotosAffiches = Array.from({ length: 40 }, (_, i) => {
  const num = i + 1;
  return {
    type: "image",
    thumb: `/trabalhos/affiches/thumbs/affiches-${num}.webp`,
    src: `/trabalhos/affiches/full/affiches-${num}.webp`,
    alt: `Affichés - ${num} / 40`,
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
  travail: {
    id: "item2",
    key: "travail",
    slug: "travail",
    media: desenhosTrabalho,
  },
  "in-the-cage": {
    id: "item3",
    key: "inTheCage",
    slug: "in-the-cage",
    media: [
      {
        type: "vimeo",
        vimeoId: "110011060",
        title: "In the CAGE (O pintor da vida contemporânea)",
      },
    ],
  },
  traces: {
    id: "item4",
    key: "traces",
    slug: "traces",
    orientation: "landscape",
    media: desenhosTraces,
  },
  chinaskee: {
    id: "item5",
    key: "chinaskee",
    slug: "chinaskee",
    media: [
      {
        type: "image",
        src: "/trabalhos/chinaskee/chinaskee.webp",
        size: "large",
      },
    ],
    secondaryMedia: [
      {
        type: "vimeo",
        vimeoId: "1252053188",
        title: "Chinaskee PEREIRA DA SILVA",
      },
    ],
  },
  "rosa-dos-ventos": {
    id: "item6",
    key: "rosaDosVentos",
    slug: "rosa-dos-ventos",
    media: [
      {
        type: "model3d",
      },
    ],
  },
  "a-bras-ouverts": {
    id: "item7",
    key: "aBrasOuverts",
    slug: "a-bras-ouverts",
    media: [
      {
        type: "vimeo",
        vimeoId: "1252894042",
        title: "À bras ouverts",
      },
    ],
  },
  imposition: {
    id: "item8",
    key: "imposition",
    slug: "imposition",
    media: fotosImposition,
  },
  affiches: {
    id: "item9",
    key: "affiches",
    slug: "affiches",
    orientation: "square",
    media: fotosAffiches,
  },
};

// Lista ordenada para gerar o menu dropdown automaticamente
export const LISTA_TRABALHOS = [
  { id: "item1", slug: "lar-partido" },
  { id: "item2", slug: "travail" },
  { id: "item3", slug: "in-the-cage" },
  { id: "item4", slug: "traces" },
  { id: "item5", slug: "chinaskee" },
  { id: "item6", slug: "rosa-dos-ventos" },
  { id: "item7", slug: "a-bras-ouverts" },
  { id: "item8", slug: "imposition" },
  { id: "item9", slug: "affiches" },
  { id: "item10", slug: "metroville" },
  { id: "item11", slug: "ben-patterson" },
  { id: "item12", slug: "re-cycle" },
  { id: "item13", slug: "une-montagne-qui-dort" },
  { id: "item14", slug: "interior-sem-fronteiras" },
  { id: "item15", slug: "charogne" },
  { id: "item16", slug: "keep-walking" },
];
