export const researchCategories = [
  "Journal Article",
  "Thesis",
  "Conference Paper",
  "Lecture Notes",
  "Dataset",
  "Working Paper",
  "Technical Report",
  "Presentation",
  "Book Chapter"
] as const;

export const departments = [
  "Computer Science",
  "Public Health",
  "Economics",
  "Education",
  "Environmental Science",
  "Engineering",
  "Social Sciences",
  "Medicine",
  "Business",
  "Humanities"
] as const;

export const acceptedFileTypes = {
  "application/pdf": [".pdf"],
  "application/vnd.ms-powerpoint": [".ppt"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
  "application/msword": [".doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "text/csv": [".csv"],
  "application/json": [".json"],
  "application/zip": [".zip"],
  "application/vnd.ms-excel": [".xls"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"],
  "application/x-spss-sav": [".sav"],
  "application/x-stata": [".dta"],
  "application/x-parquet": [".parquet"],
  "application/octet-stream": [".sav", ".dta", ".rdata", ".parquet"],
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "text/plain": [".txt"]
} as const;

export const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Most downloaded", value: "downloads" },
  { label: "Most viewed", value: "views" },
  { label: "Highest rated", value: "rating" },
  { label: "Publication year", value: "year" }
] as const;

export type ResearchSort = (typeof sortOptions)[number]["value"];

export type ResearchSummary = {
  id: string;
  title: string;
  slug: string;
  authors: string[];
  abstract: string;
  keywords: string[];
  publicationYear: number;
  department: string;
  category: string;
  doi?: string | null;
  createdAt: string;
  downloadCount: number;
  viewCount: number;
  ratingAverage: number;
  files: Array<{
    id: string;
    name: string;
    kind: string;
    mimeType: string;
    size: number;
    publicUrl: string;
  }>;
  uploadedBy?: {
    id: string;
    name: string;
    title?: string | null;
    institution?: string | null;
  };
};
