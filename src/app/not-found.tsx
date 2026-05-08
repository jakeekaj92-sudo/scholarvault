import Link from "next/link";
import { SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="grid min-h-[calc(100vh-8rem)] place-items-center px-4 py-12 text-center">
      <div>
        <SearchX className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h1 className="mt-5 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 max-w-md text-muted-foreground">The archive entry or page you requested could not be found.</p>
        <Link href="/library" className={cn(buttonVariants(), "mt-6")}>
          Return to library
        </Link>
      </div>
    </section>
  );
}
