import type { ResearchMaterial } from "@prisma/client";

type CitationInput = Pick<
  ResearchMaterial,
  "title" | "authors" | "publicationYear" | "doi" | "category" | "department"
>;

function authorList(authors: string[]) {
  return authors.length ? authors.join(", ") : "Unknown author";
}

export function toApa(material: CitationInput) {
  const doi = material.doi ? ` https://doi.org/${material.doi.replace(/^https?:\/\/doi.org\//, "")}` : "";
  return `${authorList(material.authors)}. (${material.publicationYear}). ${material.title}. ${material.category}, ${material.department}.${doi}`;
}

export function toMla(material: CitationInput) {
  const doi = material.doi ? ` doi:${material.doi.replace(/^https?:\/\/doi.org\//, "")}.` : "";
  return `${authorList(material.authors)}. "${material.title}." ${material.category}, ${material.publicationYear}, ${material.department}.${doi}`;
}

export function toBibtex(material: CitationInput & { id: string }) {
  const key = `${material.authors[0]?.split(" ").pop() || "research"}${material.publicationYear}`.replace(/[^a-zA-Z0-9]/g, "");
  return `@misc{${key},
  title={${material.title}},
  author={${material.authors.join(" and ")}},
  year={${material.publicationYear}},
  note={${material.category}, ${material.department}}${material.doi ? `,\n  doi={${material.doi.replace(/^https?:\/\/doi.org\//, "")}}` : ""}
}`;
}
