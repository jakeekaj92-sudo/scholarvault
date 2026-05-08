"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const heroImage =
  "https://images.unsplash.com/photo-1753613648242-6b6c5b88e4d1?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=2400";

export function Hero() {
  return (
    <section className="relative min-h-[82vh] overflow-hidden border-b">
      <Image
        src={heroImage}
        alt="Researcher working on a laptop in a quiet academic workspace"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,18,27,0.86),rgba(7,18,27,0.58)_42%,rgba(7,18,27,0.18)),linear-gradient(180deg,rgba(7,18,27,0.20),rgba(7,18,27,0.72))]" />
      <div className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <Badge tone="gold" className="mb-5 border-white/20 bg-white/15 text-white backdrop-blur">
            <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden />
            Premium academic repository platform
          </Badge>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="academic-title text-5xl font-semibold leading-[1.04] tracking-normal text-white sm:text-6xl lg:text-7xl"
          >
            ScholarVault
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-white/82"
          >
            Upload, organize, preview, cite, search, and share research papers, theses, datasets, lecture notes, journals, and conference materials in one fast academic workspace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link href="/library" className={cn(buttonVariants({ size: "lg" }))}>
              <Search className="h-4 w-4" aria-hidden />
              Explore library
            </Link>
            <Link href="/upload" className={cn(buttonVariants({ variant: "secondary", size: "lg" }), "bg-white/14 text-white backdrop-blur hover:bg-white/22")}>
              Upload research
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {[
              ["42k", "indexed files"],
              ["8.7k", "researchers"],
              ["99.9%", "archive uptime"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-md border border-white/16 bg-white/10 p-4 text-white backdrop-blur">
                <p className="text-2xl font-semibold">{value}</p>
                <p className="mt-1 text-xs text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
