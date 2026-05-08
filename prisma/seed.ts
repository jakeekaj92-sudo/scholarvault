import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/password";
import { slugify } from "../src/lib/utils";

const prisma = new PrismaClient();

const demoMaterials = [
  {
    title: "Climate Resilience Strategies for Coastal Universities",
    authors: ["Dr. Amara Okafor", "Luis Chen"],
    abstract:
      "This study evaluates campus-level climate adaptation strategies across coastal universities, with a focus on flood risk modelling, student housing resilience, and operational continuity during severe weather events.",
    keywords: ["climate resilience", "higher education", "coastal planning", "risk modelling"],
    publicationYear: 2025,
    department: "Environmental Science",
    category: "Journal Article",
    doi: "10.5281/zenodo.905201",
    file: { name: "climate-resilience-coastal-universities.pdf", kind: "PDF", mimeType: "application/pdf" }
  },
  {
    title: "Explainable AI Feedback Loops in Undergraduate STEM Courses",
    authors: ["Prof. Nadia Mwangi", "Elliot Park", "Mina Alvarez"],
    abstract:
      "A mixed-methods investigation into how explainable AI tutoring systems can improve formative feedback in introductory STEM courses without weakening student agency or assessment integrity.",
    keywords: ["AI in education", "learning analytics", "explainability", "STEM"],
    publicationYear: 2026,
    department: "Education",
    category: "Conference Paper",
    doi: "10.1145/eduai.2026.018",
    file: { name: "explainable-ai-feedback-loops.pptx", kind: "PPTX", mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation" }
  },
  {
    title: "Open Health Data Governance in East African Referral Hospitals",
    authors: ["Dr. Samir Patel", "Grace Wanjiru"],
    abstract:
      "The paper proposes a privacy-preserving governance framework for sharing hospital datasets with research teams, balancing reproducibility, consent, data minimization, and auditability.",
    keywords: ["public health", "data governance", "privacy", "reproducibility"],
    publicationYear: 2024,
    department: "Public Health",
    category: "Technical Report",
    doi: "10.17605/osf.io/healthgov24",
    file: { name: "open-health-data-governance.docx", kind: "DOCX", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }
  },
  {
    title: "Microfinance Access and Agricultural Productivity: A Panel Dataset",
    authors: ["Helena Brooks", "Dr. David Otieno"],
    abstract:
      "A curated longitudinal dataset covering household credit access, rainfall exposure, crop choice, and yield outcomes across three agricultural regions from 2018 to 2025.",
    keywords: ["microfinance", "agriculture", "panel data", "development economics"],
    publicationYear: 2025,
    department: "Economics",
    category: "Dataset",
    doi: "10.7910/dvn/microag25",
    file: { name: "microfinance-agriculture-panel.csv", kind: "CSV", mimeType: "text/csv" }
  },
  {
    title: "Low-Power Edge Sensors for Structural Health Monitoring",
    authors: ["Dr. Isaac Romero", "Aisha Khan"],
    abstract:
      "This thesis presents a low-power sensing architecture for bridges and public infrastructure, combining compressed vibration signals, solar trickle charging, and anomaly detection.",
    keywords: ["edge sensors", "civil engineering", "anomaly detection", "infrastructure"],
    publicationYear: 2023,
    department: "Engineering",
    category: "Thesis",
    doi: "10.25740/edge-structural-2023",
    file: { name: "edge-sensors-structural-health.pdf", kind: "PDF", mimeType: "application/pdf" }
  },
  {
    title: "Civic Trust and Digital Public Services After Rapid Platform Migration",
    authors: ["Dr. Priya Nair", "Jonas Meyer"],
    abstract:
      "An analysis of trust recovery patterns after public service agencies move essential workflows to digital platforms, drawing on survey and interview data from five cities.",
    keywords: ["digital government", "civic trust", "platform migration", "public policy"],
    publicationYear: 2026,
    department: "Social Sciences",
    category: "Working Paper",
    doi: "10.31235/osf.io/civictrust",
    file: { name: "civic-trust-digital-services.pdf", kind: "PDF", mimeType: "application/pdf" }
  }
] as const;

async function main() {
  const [adminPassword, userPassword] = await Promise.all([
    hashPassword("Admin12345!"),
    hashPassword("Research12345!")
  ]);

  const admin = await prisma.user.upsert({
    where: { email: "admin@scholarvault.test" },
    update: {},
    create: {
      name: "Dr. Lena Hart",
      email: "admin@scholarvault.test",
      passwordHash: adminPassword,
      role: "ADMIN",
      title: "Repository Director",
      department: "Computer Science",
      institution: "ScholarVault Institute",
      bio: "Curates interdisciplinary research collections and supports open scholarship workflows.",
      emailVerifiedAt: new Date()
    }
  });

  const user = await prisma.user.upsert({
    where: { email: "researcher@scholarvault.test" },
    update: {},
    create: {
      name: "Dr. Marcus Bell",
      email: "researcher@scholarvault.test",
      passwordHash: userPassword,
      role: "USER",
      title: "Senior Research Fellow",
      department: "Public Health",
      institution: "Northbridge University",
      bio: "Works on reproducible evidence systems, health data governance, and academic collaboration.",
      emailVerifiedAt: new Date()
    }
  });

  for (const [index, material] of demoMaterials.entries()) {
    const owner = index % 2 === 0 ? admin : user;
    const slug = `${slugify(material.title)}-${material.publicationYear}`;
    const created = await prisma.researchMaterial.upsert({
      where: { slug },
      update: {},
      create: {
        title: material.title,
        slug,
        authors: [...material.authors],
        abstract: material.abstract,
        keywords: [...material.keywords],
        publicationYear: material.publicationYear,
        department: material.department,
        category: material.category,
        doi: material.doi,
        citationFormat: "",
        downloadCount: 86 + index * 39,
        viewCount: 420 + index * 181,
        bookmarkCount: 12 + index * 4,
        ratingAverage: 4.1 + (index % 4) * 0.2,
        ratingCount: 9 + index * 3,
        popularityScore: 70 + index * 8,
        uploadedById: owner.id,
        versions: {
          create: {
            number: 1,
            notes: "Initial archive import"
          }
        }
      }
    });

    const version = await prisma.researchVersion.findFirstOrThrow({
      where: { materialId: created.id, number: 1 }
    });

    await prisma.researchFile.upsert({
      where: { storageKey: `demo/${material.file.name}` },
      update: {},
      create: {
        materialId: created.id,
        versionId: version.id,
        name: material.file.name,
        kind: material.file.kind,
        mimeType: material.file.mimeType,
        size: 900000 + index * 143000,
        storageKey: `demo/${material.file.name}`,
        publicUrl: `/demo/${material.file.name}`,
        checksum: `demo-checksum-${index}`
      }
    });
  }

  await prisma.notification.createMany({
    data: [
      {
        userId: user.id,
        type: "SYSTEM",
        title: "Welcome to ScholarVault",
        body: "Your demo workspace is ready with sample research materials."
      },
      {
        userId: admin.id,
        type: "DOWNLOAD",
        title: "Trending material",
        body: "Climate Resilience Strategies is gaining downloads this week."
      }
    ],
    skipDuplicates: true
  });

  console.log("Seed complete");
  console.log("Admin: admin@scholarvault.test / Admin12345!");
  console.log("User: researcher@scholarvault.test / Research12345!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
