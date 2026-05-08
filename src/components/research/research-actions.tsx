"use client";

import { FormEvent, useState } from "react";
import { Bookmark, Download, MessageSquare, Share2, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ResearchActions({ materialId, fallbackUrl }: { materialId: string; fallbackUrl: string }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  async function bookmark() {
    const response = await fetch(`/api/research/${materialId}/bookmark`, { method: "POST" });
    response.ok ? toast.success("Saved to bookmarks.") : toast.error("Log in to bookmark this material.");
  }

  async function rate(score: number) {
    setRating(score);
    const response = await fetch(`/api/research/${materialId}/rating`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ score })
    });
    response.ok ? toast.success("Rating saved.") : toast.error("Log in to rate this material.");
  }

  async function download() {
    const response = await fetch(`/api/research/${materialId}/download`, { method: "POST" });
    if (response.ok) {
      const data = await response.json();
      window.location.href = data.url;
      return;
    }
    window.location.href = fallbackUrl;
  }

  async function share() {
    const response = await fetch(`/api/research/${materialId}/share`, { method: "POST" });
    const data = response.ok ? await response.json() : null;
    await navigator.clipboard.writeText(data?.url || window.location.href);
    toast.success(response.ok ? "Share link copied." : "Public page link copied.");
  }

  async function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch(`/api/research/${materialId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: comment })
    });
    if (response.ok) {
      setComment("");
      toast.success("Comment posted.");
    } else {
      toast.error("Log in to comment.");
    }
  }

  return (
    <div className="grid gap-4">
      <div className="grid gap-2 sm:grid-cols-3">
        <Button type="button" onClick={download}>
          <Download className="h-4 w-4" aria-hidden />
          Download
        </Button>
        <Button type="button" variant="secondary" onClick={bookmark}>
          <Bookmark className="h-4 w-4" aria-hidden />
          Bookmark
        </Button>
        <Button type="button" variant="outline" onClick={share}>
          <Share2 className="h-4 w-4" aria-hidden />
          Share
        </Button>
      </div>
      <div className="rounded-md border bg-card p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">Rate this research</h2>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((score) => (
              <button key={score} type="button" className="p-1 text-accent" onClick={() => rate(score)} aria-label={`Rate ${score} stars`}>
                <Star className={score <= rating ? "h-5 w-5 fill-current" : "h-5 w-5"} aria-hidden />
              </button>
            ))}
          </div>
        </div>
      </div>
      <form className="rounded-md border bg-card p-4" onSubmit={submitComment}>
        <div className="mb-3 flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-primary" aria-hidden />
          <h2 className="text-sm font-semibold">Join the discussion</h2>
        </div>
        <Textarea value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Add a scholarly comment or replication note" />
        <Button className="mt-3" type="submit" variant="secondary">Post comment</Button>
      </form>
    </div>
  );
}
