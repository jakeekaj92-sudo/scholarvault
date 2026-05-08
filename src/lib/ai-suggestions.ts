import { prisma } from "@/lib/prisma";
import { cleanText } from "@/lib/sanitize";

const academicExpansions: Record<string, string[]> = {
  climate: ["climate resilience", "carbon policy", "renewable energy adoption"],
  ai: ["machine learning ethics", "large language models", "AI in education"],
  health: ["public health surveillance", "maternal health outcomes", "health systems"],
  economics: ["development economics", "labor market outcomes", "financial inclusion"],
  education: ["learning analytics", "inclusive education", "curriculum design"],
  data: ["open datasets", "data governance", "reproducibility"]
};

export async function getSearchSuggestions(query: string) {
  const cleanQuery = cleanText(query, 80).toLowerCase();
  const seed = cleanQuery.split(/\s+/)[0] || "";
  const heuristic = academicExpansions[seed] || [];

  const popularKeywords = await prisma.researchMaterial.findMany({
    where: {
      status: "PUBLISHED",
      isPublic: true,
      OR: cleanQuery
        ? [
            { title: { contains: cleanQuery, mode: "insensitive" } },
            { abstract: { contains: cleanQuery, mode: "insensitive" } },
            { keywords: { has: cleanQuery } }
          ]
        : undefined
    },
    select: {
      keywords: true,
      title: true
    },
    orderBy: [{ downloadCount: "desc" }, { viewCount: "desc" }],
    take: 8
  });

  const derived = popularKeywords.flatMap((item) => [item.title, ...item.keywords]).filter(Boolean);
  return Array.from(new Set([...heuristic, ...derived])).slice(0, 8);
}
