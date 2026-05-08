-- Optional production index for PostgreSQL full-text search.
-- Run after `prisma db push` or add it to a Prisma migration.

CREATE INDEX IF NOT EXISTS research_material_fulltext_idx
ON "ResearchMaterial"
USING GIN (
  to_tsvector(
    'english',
    coalesce("title", '') || ' ' ||
    coalesce("abstract", '') || ' ' ||
    coalesce("department", '') || ' ' ||
    coalesce("category", '') || ' ' ||
    coalesce("doi", '') || ' ' ||
    coalesce(array_to_string("authors", ' '), '') || ' ' ||
    coalesce(array_to_string("keywords", ' '), '')
  )
);
