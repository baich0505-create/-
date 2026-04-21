export type LabWork = {
  id: string;
  title: string;
  year?: string;
  tags: string[];
};

// 先用占位内容；你后续换成真实海报/物料即可
export const labWorks: LabWork[] = Array.from({ length: 10 }).map((_, idx) => ({
  id: `lab-${idx + 1}`,
  title: `Poster / Visual ${idx + 1}`,
  year: idx < 4 ? "2024" : idx < 7 ? "2023" : "2022",
  tags: idx % 2 === 0 ? ["Poster", "Print"] : ["Typography", "Collage"],
}));

