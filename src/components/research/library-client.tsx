"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Filter, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { ResearchCard } from "@/components/research/research-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { departments, researchCategories, sortOptions, type ResearchSummary } from "@/types/research";
import { demoResearch } from "@/lib/demo-data";

type SearchState = {
  q: string;
  year: string;
  category: string;
  department: string;
  sort: string;
};

export function LibraryClient() {
  const [state, setState] = useState<SearchState>({ q: "", year: "", category: "", department: "", sort: "newest" });
  const [items, setItems] = useState<ResearchSummary[]>(demoResearch);
  const [suggestions, setSuggestions] = useState<string[]>(["climate resilience", "AI in education", "open health data"]);
  const [loading, setLoading] = useState(false);

  const visibleItems = useMemo(() => {
    const query = state.q.toLowerCase();
    return items.filter((item) => {
      if (state.category && item.category !== state.category) return false;
      if (state.department && item.department !== state.department) return false;
      if (state.year && String(item.publicationYear) !== state.year) return false;
      if (!query) return true;
      return [item.title, item.abstract, item.department, item.category, item.authors.join(" "), item.keywords.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
  }, [items, state]);

  useEffect(() => {
    if (!state.q) return;
    const controller = new AbortController();
    fetch(`/api/search/suggestions?q=${encodeURIComponent(state.q)}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => setSuggestions(data.suggestions || []))
      .catch(() => undefined);
    return () => controller.abort();
  }, [state.q]);

  async function search(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setLoading(true);
    const params = new URLSearchParams();
    Object.entries(state).forEach(([key, value]) => {
      if (value && key !== "department") params.set(key, value);
    });
    try {
      const response = await fetch(`/api/research?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data.items) && data.items.length) setItems(data.items);
      }
    } catch {
      setItems(demoResearch);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="h-fit rounded-md border bg-card p-4 shadow-sm lg:sticky lg:top-24">
        <div className="mb-4 flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" aria-hidden />
          <h2 className="text-sm font-semibold">Refine discovery</h2>
        </div>
        <form className="grid gap-4" onSubmit={search}>
          <label className="grid gap-2 text-sm font-medium">
            Search
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" aria-hidden />
              <Input className="pl-9" value={state.q} onChange={(e) => setState((old) => ({ ...old, q: e.target.value }))} placeholder="DOI, author, keyword" />
            </div>
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Category
            <select className="focus-ring h-11 rounded-md border bg-background px-3 text-sm" value={state.category} onChange={(e) => setState((old) => ({ ...old, category: e.target.value }))}>
              <option value="">All categories</option>
              {researchCategories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Department
            <select className="focus-ring h-11 rounded-md border bg-background px-3 text-sm" value={state.department} onChange={(e) => setState((old) => ({ ...old, department: e.target.value }))}>
              <option value="">All departments</option>
              {departments.map((department) => (
                <option key={department}>{department}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Year
            <Input value={state.year} onChange={(e) => setState((old) => ({ ...old, year: e.target.value }))} placeholder="2026" inputMode="numeric" />
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Sort
            <select className="focus-ring h-11 rounded-md border bg-background px-3 text-sm" value={state.sort} onChange={(e) => setState((old) => ({ ...old, sort: e.target.value }))}>
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <Button type="submit">
            <Filter className="h-4 w-4" aria-hidden />
            Apply filters
          </Button>
        </form>

        <div className="mt-6 rounded-md bg-muted p-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Sparkles className="h-4 w-4 text-primary" aria-hidden />
            Search suggestions
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {suggestions.slice(0, 6).map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                className="rounded-full bg-background px-3 py-1 text-xs text-muted-foreground transition hover:text-foreground"
                onClick={() => setState((old) => ({ ...old, q: suggestion }))}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">{visibleItems.length} research materials</h2>
            <p className="text-sm text-muted-foreground">Search across papers, slides, theses, datasets, and notes.</p>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-4">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        ) : visibleItems.length ? (
          <div className="grid gap-4">
            {visibleItems.map((item) => (
              <ResearchCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <EmptyState title="No research found" description="Adjust your filters or try a broader academic keyword." actionLabel="Reset filters" onAction={() => setState({ q: "", year: "", category: "", department: "", sort: "newest" })} />
        )}
      </section>
    </div>
  );
}
