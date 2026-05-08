import { FileKind, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { ResearchSort } from "@/types/research";

type SearchParams = {
  q?: string;
  year?: number;
  category?: string;
  author?: string;
  fileType?: string;
  tag?: string;
  sort?: ResearchSort;
  take?: number;
  skip?: number;
};

export function materialInclude() {
  return {
    files: true,
    uploadedBy: {
      select: {
        id: true,
        name: true,
        title: true,
        institution: true
      }
    }
  } satisfies Prisma.ResearchMaterialInclude;
}

function orderBy(sort: ResearchSort | undefined): Prisma.ResearchMaterialOrderByWithRelationInput[] {
  switch (sort) {
    case "downloads":
      return [{ downloadCount: "desc" }, { createdAt: "desc" }];
    case "views":
      return [{ viewCount: "desc" }, { createdAt: "desc" }];
    case "rating":
      return [{ ratingAverage: "desc" }, { ratingCount: "desc" }];
    case "year":
      return [{ publicationYear: "desc" }, { createdAt: "desc" }];
    case "newest":
    default:
      return [{ createdAt: "desc" }];
  }
}

function whereFromParams(params: SearchParams, ids?: string[]) {
  const where: Prisma.ResearchMaterialWhereInput = {
    status: "PUBLISHED",
    isPublic: true
  };

  if (ids) where.id = { in: ids };
  if (params.year) where.publicationYear = params.year;
  if (params.category) where.category = params.category;
  if (params.tag) where.keywords = { has: params.tag };
  if (params.author) where.authors = { has: params.author };
  if (params.fileType) {
    const kind = params.fileType.toUpperCase() as FileKind;
    if (Object.values(FileKind).includes(kind)) {
      where.files = {
        some: {
          kind
        }
      };
    }
  }

  if (params.q && !ids) {
    where.OR = [
      { title: { contains: params.q, mode: "insensitive" } },
      { abstract: { contains: params.q, mode: "insensitive" } },
      { department: { contains: params.q, mode: "insensitive" } },
      { category: { contains: params.q, mode: "insensitive" } },
      { doi: { contains: params.q, mode: "insensitive" } },
      { keywords: { has: params.q } },
      { authors: { has: params.q } }
    ];
  }

  return where;
}

export async function searchResearch(params: SearchParams) {
  const take = Math.min(params.take || 12, 60);
  const skip = params.skip || 0;
  const q = params.q?.trim();

  if (q && q.length > 1) {
    try {
      const rows = await prisma.$queryRaw<{ id: string }[]>(Prisma.sql`
        SELECT "id"
        FROM "ResearchMaterial"
        WHERE "status" = 'PUBLISHED'
          AND "isPublic" = true
          AND to_tsvector(
            'english',
            coalesce("title", '') || ' ' ||
            coalesce("abstract", '') || ' ' ||
            coalesce("department", '') || ' ' ||
            coalesce("category", '') || ' ' ||
            coalesce("doi", '') || ' ' ||
            coalesce(array_to_string("authors", ' '), '') || ' ' ||
            coalesce(array_to_string("keywords", ' '), '')
          ) @@ websearch_to_tsquery('english', ${q})
        ORDER BY ts_rank(
          to_tsvector(
            'english',
            coalesce("title", '') || ' ' ||
            coalesce("abstract", '') || ' ' ||
            coalesce("department", '') || ' ' ||
            coalesce("category", '') || ' ' ||
            coalesce("doi", '') || ' ' ||
            coalesce(array_to_string("authors", ' '), '') || ' ' ||
            coalesce(array_to_string("keywords", ' '), '')
          ),
          websearch_to_tsquery('english', ${q})
        ) DESC
        LIMIT ${take}
        OFFSET ${skip}
      `);

      const ids = rows.map((row) => row.id);
      if (ids.length) {
        const materials = await prisma.researchMaterial.findMany({
          where: whereFromParams(params, ids),
          include: materialInclude()
        });
        return materials.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
      }
    } catch {
      // Fall through to portable Prisma filters if the optional Postgres FTS index
      // has not been applied yet.
    }
  }

  return prisma.researchMaterial.findMany({
    where: whereFromParams(params),
    include: materialInclude(),
    orderBy: orderBy(params.sort),
    take,
    skip
  });
}
