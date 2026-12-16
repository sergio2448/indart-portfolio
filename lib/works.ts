// Fuente: Dossier de obra 2026. Las imágenes van en public/works/<slug>.jpg
// (1600 px de lado mayor) y public/works/thumb/<slug>.jpg (900 px, para la grilla).
// Todavía no están en el repositorio: mientras falten, el sitio muestra un bloque "imagen pendiente".
export type Work = {
  slug: string;
  title: string;
  year: string;
  category: "Pintura" | "Ilustración";
  medium: string;
  dimensions: string;
  /** Tamaño en píxeles de la imagen publicada. */
  width: number;
  height: number;
};

export const works: Work[] = [
  { slug: "nolite-te-bastardes-carborundorum", title: "Nolite te bastardes carborundorum", year: "2026", category: "Pintura", medium: "Acrílico y acuarela sobre papel", dimensions: "42 × 29,7 cm", width: 1124, height: 1600 },
  { slug: "virgen-de-fuego", title: "Virgen de fuego", year: "2025", category: "Pintura", medium: "Óleo sobre papel", dimensions: "42 × 29,7 cm", width: 1126, height: 1600 },
  { slug: "vistete-de-flores-fecundadas-de-placer", title: "Vístete de flores fecundadas de placer", year: "2025", category: "Pintura", medium: "Óleo sobre papel", dimensions: "42 × 29,7 cm", width: 1148, height: 1600 },
  { slug: "intuicion", title: "Intuición", year: "2026", category: "Pintura", medium: "Acrílico y acuarela sobre papel", dimensions: "29,7 × 21 cm", width: 1163, height: 1600 },
  { slug: "autorretrato", title: "Autorretrato", year: "2021", category: "Pintura", medium: "Óleo sobre lienzo", dimensions: "50 × 40 cm", width: 1273, height: 1600 },
  { slug: "autorretrato-con-holter", title: "Autorretrato con holter", year: "2022", category: "Ilustración", medium: "Policromos sobre papel", dimensions: "42 × 29,7 cm", width: 1163, height: 1600 },
  { slug: "lilith-y-venus", title: "Lilith y Venus", year: "2024", category: "Ilustración", medium: "Acuarela y policromos sobre papel", dimensions: "29,7 × 42 cm", width: 1600, height: 1149 },
  { slug: "sangrado-libre", title: "Sangrado libre", year: "2023", category: "Ilustración", medium: "Acuarela y policromos", dimensions: "42 × 29,7 cm", width: 1163, height: 1600 },
];

export const featuredWork = works[0];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}
