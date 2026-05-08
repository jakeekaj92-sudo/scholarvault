import type React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  tone = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: "default" | "teal" | "gold" | "muted" | "success" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        tone === "default" && "border-border bg-card text-foreground",
        tone === "teal" && "border-primary/20 bg-primary/10 text-primary",
        tone === "gold" && "border-accent/30 bg-accent/15 text-accent-foreground dark:text-accent",
        tone === "muted" && "border-transparent bg-muted text-muted-foreground",
        tone === "success" && "border-success/20 bg-success/10 text-success",
        className
      )}
      {...props}
    />
  );
}
