import type { ResearchSummary } from "@/types/research";

export const demoResearch: ResearchSummary[] = [
  {
    id: "demo-climate",
    slug: "climate-resilience-strategies-for-coastal-universities-2025",
    title: "Climate Resilience Strategies for Coastal Universities",
    authors: ["Dr. Amara Okafor", "Luis Chen"],
    abstract:
      "Campus-level adaptation strategies for flood risk, student housing resilience, and operational continuity during severe weather events.",
    keywords: ["climate resilience", "higher education", "coastal planning", "risk modelling"],
    publicationYear: 2025,
    department: "Environmental Science",
    category: "Journal Article",
    doi: "10.5281/zenodo.905201",
    createdAt: "2026-04-21T10:00:00.000Z",
    downloadCount: 512,
    viewCount: 3100,
    ratingAverage: 4.7,
    files: [
      {
        id: "file-climate",
        name: "climate-resilience-coastal-universities.pdf",
        kind: "PDF",
        mimeType: "application/pdf",
        size: 2450000,
        publicUrl: "/demo/climate-resilience-coastal-universities.pdf"
      }
    ],
    uploadedBy: {
      id: "u1",
      name: "Dr. Lena Hart",
      title: "Repository Director",
      institution: "ScholarVault Institute"
    }
  },
  {
    id: "demo-ai",
    slug: "explainable-ai-feedback-loops-in-undergraduate-stem-courses-2026",
    title: "Explainable AI Feedback Loops in Undergraduate STEM Courses",
    authors: ["Prof. Nadia Mwangi", "Elliot Park", "Mina Alvarez"],
    abstract:
      "A mixed-methods investigation into explainable AI tutoring systems for formative feedback in introductory STEM courses.",
    keywords: ["AI in education", "learning analytics", "explainability", "STEM"],
    publicationYear: 2026,
    department: "Education",
    category: "Conference Paper",
    doi: "10.1145/eduai.2026.018",
    createdAt: "2026-04-18T10:00:00.000Z",
    downloadCount: 389,
    viewCount: 2240,
    ratingAverage: 4.5,
    files: [
      {
        id: "file-ai",
        name: "explainable-ai-feedback-loops.pptx",
        kind: "PPTX",
        mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        size: 4920000,
        publicUrl: "/demo/explainable-ai-feedback-loops.pptx"
      }
    ],
    uploadedBy: {
      id: "u2",
      name: "Dr. Marcus Bell",
      title: "Senior Research Fellow",
      institution: "Northbridge University"
    }
  },
  {
    id: "demo-health",
    slug: "open-health-data-governance-in-east-african-referral-hospitals-2024",
    title: "Open Health Data Governance in East African Referral Hospitals",
    authors: ["Dr. Samir Patel", "Grace Wanjiru"],
    abstract:
      "A privacy-preserving governance framework for sharing hospital datasets with research teams while balancing reproducibility and consent.",
    keywords: ["public health", "data governance", "privacy", "reproducibility"],
    publicationYear: 2024,
    department: "Public Health",
    category: "Technical Report",
    doi: "10.17605/osf.io/healthgov24",
    createdAt: "2026-04-12T10:00:00.000Z",
    downloadCount: 271,
    viewCount: 1840,
    ratingAverage: 4.3,
    files: [
      {
        id: "file-health",
        name: "open-health-data-governance.docx",
        kind: "DOCX",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        size: 1380000,
        publicUrl: "/demo/open-health-data-governance.docx"
      }
    ],
    uploadedBy: {
      id: "u3",
      name: "Grace Wanjiru",
      title: "Data Steward",
      institution: "East Africa Health Data Lab"
    }
  },
  {
    id: "demo-econ",
    slug: "microfinance-access-and-agricultural-productivity-a-panel-dataset-2025",
    title: "Microfinance Access and Agricultural Productivity: A Panel Dataset",
    authors: ["Helena Brooks", "Dr. David Otieno"],
    abstract:
      "A curated longitudinal dataset covering household credit access, rainfall exposure, crop choice, and yield outcomes from 2018 to 2025.",
    keywords: ["microfinance", "agriculture", "panel data", "development economics"],
    publicationYear: 2025,
    department: "Economics",
    category: "Dataset",
    doi: "10.7910/dvn/microag25",
    createdAt: "2026-03-27T10:00:00.000Z",
    downloadCount: 644,
    viewCount: 3920,
    ratingAverage: 4.8,
    files: [
      {
        id: "file-econ",
        name: "microfinance-agriculture-panel.csv",
        kind: "CSV",
        mimeType: "text/csv",
        size: 860000,
        publicUrl: "/demo/microfinance-agriculture-panel.csv"
      }
    ],
    uploadedBy: {
      id: "u4",
      name: "Dr. David Otieno",
      title: "Economist",
      institution: "Nairobi Policy School"
    }
  }
];

export const dashboardSeries = [
  { month: "Jan", uploads: 28, downloads: 940, views: 3100 },
  { month: "Feb", uploads: 36, downloads: 1210, views: 3900 },
  { month: "Mar", uploads: 42, downloads: 1480, views: 4700 },
  { month: "Apr", uploads: 57, downloads: 1840, views: 5600 },
  { month: "May", uploads: 65, downloads: 2260, views: 6400 },
  { month: "Jun", uploads: 72, downloads: 2510, views: 7100 }
];

export const categoryStats = [
  { name: "Papers", value: 42 },
  { name: "Theses", value: 18 },
  { name: "Datasets", value: 16 },
  { name: "Slides", value: 12 },
  { name: "Notes", value: 22 }
];
