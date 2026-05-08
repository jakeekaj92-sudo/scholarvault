import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ResearchCard } from "@/components/research/research-card";
import { buttonVariants } from "@/components/ui/button";
import { demoResearch } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export function RecentCarousel() {
  return (
    <section className="border-y bg-card/35">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="academic-title text-3xl font-semibold tracking-normal sm:text-4xl">Recently added</h2>
            <p className="mt-3 text-muted-foreground">A sample of the latest papers, slides, reports, and datasets entering the archive.</p>
          </div>
          <Link href="/library" className={cn(buttonVariants({ variant: "outline" }))}>
            View all
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="scrollbar-thin mt-8 flex snap-x gap-4 overflow-x-auto pb-3">
          {demoResearch.map((item) => (
            <div key={item.id} className="min-w-[320px] snap-start md:min-w-[430px]">
              <ResearchCard item={item} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
