export const WORKS_CATALOG = [
  { slug: "lar-partido", menuKey: "item1", dataKey: "larPartido", year: "2023", cover: "/public/trabalhos/lar-partido/cover.webp" },
  { slug: "travail", menuKey: "item2", dataKey: "travail", year: "2014–2017", cover: "/public/trabalhos/trabalho/cover.webp" },
  { slug: "in-the-cage", menuKey: "item3", dataKey: "inTheCage", year: "2014–2015", cover: "/public/trabalhos/in-the-cage/cover.webp" },
  { slug: "traces", menuKey: "item4", dataKey: "traces", year: "2013", cover: "/public/trabalhos/traces/cover.webp" },
  { slug: "chinaskee", menuKey: "item5", dataKey: "chinaskee", year: "2003–2023", cover: "/public/trabalhos/chinaskee/cover.webp" },
  { slug: "rosa-dos-ventos", menuKey: "item6", dataKey: "rosaDosVentos", year: "2012", cover: "/public/trabalhos/rosa-dos-ventos/cover.webp" },
  { slug: "a-bras-ouverts", menuKey: "item7", dataKey: "aBrasOuverts", year: "2011", cover: "/public/trabalhos/a-bras-ouverts/cover.webp" },
  { slug: "imposition", menuKey: "item8", dataKey: "imposition", year: "2011–2026", cover: "/public/trabalhos/imposition/cover.webp" },
  { slug: "affiches", menuKey: "item9", dataKey: "affiches", year: "2011–2026", cover: "/public/trabalhos/affiches/cover.webp" },
  { slug: "metroville", menuKey: "item10", dataKey: "metroville", year: "2014", cover: "/public/trabalhos/metroville/cover.webp" },
  //{ slug: "ben-patterson-performance", menuKey: "item11", dataKey: "benPatterson", year: "2010", cover: "/public/trabalhos/ben-patterson/cover.webp" },
  { slug: "re-cycle", menuKey: "item12", dataKey: "reCycle", year: "2010", cover: "/public/trabalhos/re-cycle/cover.webp" },
  { slug: "une-montagne-qui-dort", menuKey: "item13", dataKey: "uneMontagneQuiDort", year: "2010", cover: "/public/trabalhos/une-montagne-qui-dort/cover.webp" },
  { slug: "la-traversee", menuKey: "item14", dataKey: "laTraversee", year: "2008", cover: "/public/trabalhos/la-traversee/cover.webp" },
  { slug: "charogne", menuKey: "item15", dataKey: "charogne", year: "2006", cover: "/public/trabalhos/charogne/cover.webp" },
  { slug: "just-walk", menuKey: "item16", dataKey: "justWalk", year: "2005", cover: "/public/trabalhos/just-walk/cover.webp" },
  { slug: "interior-sem-fronteiras", menuKey: "item17", dataKey: "interiorSemFronteiras", year: "2004", cover: "/public/trabalhos/interior-sem-fronteiras/cover.webp" }
];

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
const paginasReCycle = Array.from({ length: 142 }, (_, i) => {
  const num = i + 1;
  return {
    type: "image",
    thumb: `/trabalhos/re-cycle/thumbs/re-cycle-${num}.webp`,
    src: `/trabalhos/re-cycle/full/re-cycle-${num}.webp`,
    alt: `(Re)Ciclo - ${num} / 158`,
  };
});
const fotosCharogne = Array.from({ length: 22 }, (_, i) => {
  const num = i + 1;
  return {
    type: "image",
    thumb: `/trabalhos/charogne/thumbs/charogne-${num}.webp`,
    src: `/trabalhos/charogne/full/charogne-${num}.webp`,
    alt: `Charogne - ${num} / 22`,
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
  metroville: {
    id: "item10",
    key: "metroville",
    slug: "metroville",
    layout: "stepped-bottom",
    media: Array.from({ length: 5 }, (_, i) => {
      const num = i + 1;
      return {
        type: "image",
        thumb: `/trabalhos/metroville/thumbs/metroville-${num}.webp`,
        src: `/trabalhos/metroville/full/metroville-${num}.webp`,
        alt: `Metroville - ${num} / 5`,
      };
    }),
  },
  "re-cycle": {
    id: "item12",
    key: "reCycle",
    slug: "re-cycle",
    media: paginasReCycle,
  },
  "une-montagne-qui-dort": {
    id: "item13",
    key: "uneMontagneQuiDort",
    slug: "une-montagne-qui-dort",
    media: [
      {
        type: "vimeo",
        vimeoId: "4649773",
        title: "Une montagne qui dort",
      },
    ],
  },
    "la-traversee": {
    id: "item14",
    key: "laTraversee",
    slug: "la-traversee",
    media: [
      {
        type: "vimeo",
        vimeoId: "1255854450",
        title: "La Traversée",
      },
    ],
  },

  charogne: {
    id: "item15",
    key: "charogne",
    slug: "charogne",
    media: fotosCharogne,
  },
  "just-walk": {
    id: "item16",
    key: "justWalk",
    slug: "just-walk",
    media: [
      {
        type: "vimeo",
        vimeoId: "52691422",
        title: "Just Walk",
      },
    ],
  },
   "interior-sem-fronteiras": {
    id: "item17",
    key: "interiorSemFronteiras",
    slug: "interior-sem-fronteiras",
    layout: "tight-pair",
    media: [
      {
        type: "image",
        thumb: "/trabalhos/interior-sem-fronteiras/thumbs/interior-1.webp",
        src: "/trabalhos/interior-sem-fronteiras/full/interior-1.webp",
        alt: "Interior sem fronteiras - 1 / 2",
      },
      {
        type: "image",
        thumb: "/trabalhos/interior-sem-fronteiras/thumbs/interior-2.webp",
        src: "/trabalhos/interior-sem-fronteiras/full/interior-2.webp",
        alt: "Interior sem fronteiras - 2 / 2",
      },
    ],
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
  //{ id: "item11", slug: "ben-patterson" },
  { id: "item12", slug: "re-cycle" },
  { id: "item13", slug: "une-montagne-qui-dort" },
  { id: "item14", slug: "la-traversee" },
  { id: "item15", slug: "charogne" },
  { id: "item16", slug: "just-walk" },
  { id: "item17", slug: "interior-sem-fronteiras" },
];
