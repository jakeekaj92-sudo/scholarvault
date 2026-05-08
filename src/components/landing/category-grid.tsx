import Link from "next/link";
import { BookOpen, Database, FileText, GraduationCap, Presentation, ScrollText } from "lucide-react";

const categories = [
  { title: "Research papers", description: "Peer-reviewed and working papers with citation metadata.", icon: FileText, href: "/library?category=Journal%20Article" },
  { title: "Theses", description: "Graduate and doctoral submissions with version history.", icon: GraduationCap, href: "/library?category=Thesis" },
  { title: "Datasets", description: "Structured data files with DOI and license details.", icon: Database, href: "/library?category=Dataset" },
  { title: "Presentations", description: "PPT and PPTX conference decks with preview support.", icon: Presentation, href: "/library?category=Presentation" },
  { title: "Lecture notes", description: "Course notes and academic teaching material.", icon: BookOpen, href: "/library?category=Lecture%20Notes" },
  { title: "Reports", description: "Technical reports, journals, and department briefs.", icon: ScrollText, href: "/library?category=Technical%20Report" }
];

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h2 className="academic-title text-3xl font-semibold tracking-normal sm:text-4xl">Designed for academic collections</h2>
        <p className="mt-3 text-muted-foreground">Structured discovery for the materials students and researchers actually exchange.</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link key={category.title} href={category.href} className="group rounded-md border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
            <div className="grid h-11 w-11 place-items-center rounded-md bg-primary/10 text-primary">
              <category.icon className="h-5 w-5" aria-hidden />
            </div>
            <h3 className="mt-5 font-semibold group-hover:text-primary">{category.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{category.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
