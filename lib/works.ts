// PLACEHOLDER CONTENT — every work below is fictional sample data.
export type Work = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  dimensions: string;
  /** Aspect ratio of the image, in arbitrary units. */
  width: number;
  height: number;
  /** Grey tone of the placeholder block. */
  tone: string;
};

export const works: Work[] = [
  { slug: "sample-work-01", title: "Sample Work 01", year: "0000", medium: "Oil on canvas (placeholder)", dimensions: "000 × 000 cm", width: 1600, height: 1000, tone: "#d6d5d1" },
  { slug: "sample-work-02", title: "Sample Work 02", year: "0000", medium: "Oil on canvas (placeholder)", dimensions: "000 × 000 cm", width: 1000, height: 1250, tone: "#c9c8c3" },
  { slug: "sample-work-03", title: "Sample Work 03", year: "0000", medium: "Acrylic on linen (placeholder)", dimensions: "000 × 000 cm", width: 1000, height: 1000, tone: "#dddcd8" },
  { slug: "sample-work-04", title: "Sample Work 04", year: "0000", medium: "Oil on canvas (placeholder)", dimensions: "000 × 000 cm", width: 1400, height: 1000, tone: "#bfbeb9" },
  { slug: "sample-work-05", title: "Sample Work 05", year: "0000", medium: "Mixed media on paper (placeholder)", dimensions: "000 × 000 cm", width: 1000, height: 1400, tone: "#d0cfca" },
  { slug: "sample-work-06", title: "Sample Work 06", year: "0000", medium: "Oil on canvas (placeholder)", dimensions: "000 × 000 cm", width: 1000, height: 1000, tone: "#c4c3be" },
  { slug: "sample-work-07", title: "Sample Work 07", year: "0000", medium: "Acrylic on linen (placeholder)", dimensions: "000 × 000 cm", width: 1000, height: 1300, tone: "#d9d8d4" },
  { slug: "sample-work-08", title: "Sample Work 08", year: "0000", medium: "Oil on canvas (placeholder)", dimensions: "000 × 000 cm", width: 1500, height: 1000, tone: "#cdccc7" },
  { slug: "sample-work-09", title: "Sample Work 09", year: "0000", medium: "Mixed media on paper (placeholder)", dimensions: "000 × 000 cm", width: 1000, height: 1200, tone: "#c1c0bb" },
];

export const featuredWork = works[0];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}
