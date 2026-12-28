"use client";

import React, { useMemo, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { experience, project } from "@/utils/portfolio";

type FilterTab = "all" | "shopify" | "experience" | "projects";

interface PortfolioItem {
  id: string;
  kind: "shopify" | "experience" | "project";
  title: string;
  subtitle: string;
  period?: string;
  companyUrl?: string;
  liveUrl?: string;
  storePassword?: string;
  github?: string;
  desc: string;
  image: StaticImageData | string;
  stacks: string[];
}

const shopifyProjects: PortfolioItem[] = [
  {
    id: "shopify-audley",
    kind: "shopify",
    title: "Audley & Heir",
    subtitle: "Shopify OS 2.0 Storefront",
    liveUrl: "https://audley-and-heir.myshopify.com/",
    storePassword: "keithjoshua",
    desc: "Custom Shopify Online Store 2.0 build featuring bespoke editorial Liquid sections, structured product metafields, and app-free storefront UX.",
    image: "/portofolio/Audley&Heir.png",
    stacks: ["Shopify OS 2.0", "Liquid", "Metafields", "Vanilla JS", "CSS"],
  },
  {
    id: "shopify-serene",
    kind: "shopify",
    title: "Serene",
    subtitle: "Shopify OS 2.0 Storefront",
    liveUrl: "https://serene-to0qj7fx.myshopify.com/",
    storePassword: "keithjoshua",
    desc: "Clean, conversion-focused Shopify Online Store 2.0 storefront with custom theme sections, responsive merchandising, and fast mobile performance.",
    image: "/portofolio/serene.png",
    stacks: ["Shopify OS 2.0", "Liquid", "JSON Schemas", "AJAX Cart"],
  },
];

const formatYearRange = (start: Date, end: Date) => {
  const s = new Date(start).toLocaleDateString("en-US", { year: "numeric", month: "short" });
  const e = new Date(end).toLocaleDateString("en-US", { year: "numeric", month: "short" });
  return `${s} – ${e}`;
};

export default function PorfolioComponent() {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [copiedPass, setCopiedPass] = useState(false);

  const items: PortfolioItem[] = useMemo(() => {
    const expItems: PortfolioItem[] = experience.map((e, i) => ({
      id: `exp-${i}`,
      kind: "experience",
      title: e.info.projectname,
      subtitle: e.experience ? `${e.experience.title} · ${e.experience.company}` : "Experience",
      period: e.experience ? formatYearRange(e.experience.StartDate, e.experience.EndDate) : undefined,
      companyUrl: e.experience?.url,
      desc: e.info.desc,
      image: e.info.image,
      stacks: e.info.stacks,
    }));

    const projItems: PortfolioItem[] = project.map((p, i) => ({
      id: `proj-${i}`,
      kind: "project",
      title: p.info.projectname,
      subtitle: "Personal Project",
      github: p.info.github,
      desc: p.info.desc,
      image: p.info.image,
      stacks: p.info.stacks,
    }));

    if (filter === "shopify") return shopifyProjects;
    if (filter === "experience") return expItems;
    if (filter === "projects") return projItems;
    return [...shopifyProjects, ...expItems, ...projItems];
  }, [filter]);

  const [selectedId, setSelectedId] = useState<string>("shopify-audley");

  const activeItem =
    items.find((item) => item.id === selectedId) ?? items[0];

  const handleCopyPassword = async (password: string) => {
    try {
      await navigator.clipboard.writeText(password);
      setCopiedPass(true);
      setTimeout(() => setCopiedPass(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <main className="bg-grid-pattern min-h-[calc(100vh-4rem)] w-full px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Header & Filter Tabs */}
        <section className="flex flex-col justify-between gap-6 border-b border-zinc-200/80 pb-8 dark:border-zinc-800 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              PORTFOLIO
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
              Selected Work &amp; Experience
            </h1>
          </div>

          <div className="inline-flex w-fit rounded-full border border-zinc-200/90 bg-white/85 p-1 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
            {(
              [
                { id: "all", label: "All" },
                { id: "shopify", label: "Shopify" },
                { id: "experience", label: "Experience" },
                { id: "projects", label: "Projects" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${active
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Editorial Index + Sticky Preview */}
        <section className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Clean Hairline Index */}
          <div className="order-2 divide-y divide-zinc-200/80 border-b border-zinc-200/80 dark:divide-zinc-800 dark:border-zinc-800 lg:order-1 lg:col-span-6">
            {items.map((item, idx) => {
              const isActive = activeItem?.id === item.id;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedId(item.id)}
                  onClick={() => setSelectedId(item.id)}
                  className={`group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors ${isActive
                    ? "text-zinc-900 dark:text-zinc-100"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-600">
                      {num}
                    </span>
                    <div>
                      <h2
                        className={`text-lg font-medium tracking-tight transition-transform duration-200 sm:text-xl ${isActive ? "translate-x-1 font-semibold" : "group-hover:translate-x-1"
                          }`}
                      >
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {item.subtitle}
                        {item.period ? ` · ${item.period}` : ""}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-sm transition-all duration-200 ${isActive
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Framed Preview */}
          <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-6">
            {activeItem && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-5"
                >
                  {/* Browser-style framed screenshot */}
                  <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/90 shadow-lg backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/90">
                    <div className="flex items-center justify-between border-b border-zinc-200/70 px-4 py-2.5 dark:border-zinc-800">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      </div>
                      <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                        {activeItem.title.toLowerCase().replace(/\s+/g, "-")}
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full bg-zinc-100 dark:bg-zinc-800">
                      <Image
                        src={activeItem.image}
                        alt={activeItem.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Clean Metadata & Description */}
                  <div className="space-y-3 px-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                        {activeItem.title}
                      </h3>

                      <div className="flex items-center gap-3">
                        {activeItem.liveUrl && (
                          <a
                            href={activeItem.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:decoration-white"
                          >
                            Visit Store ↗
                          </a>
                        )}
                        {activeItem.companyUrl && (
                          <a
                            href={activeItem.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 dark:text-zinc-300 dark:decoration-zinc-700 dark:hover:text-white"
                          >
                            Company ↗
                          </a>
                        )}
                        {activeItem.github && (
                          <a
                            href={activeItem.github}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 dark:text-zinc-300 dark:decoration-zinc-700 dark:hover:text-white"
                          >
                            GitHub ↗
                          </a>
                        )}
                      </div>
                    </div>

                    {activeItem.storePassword && (
                      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-zinc-200/80 bg-zinc-50/90 px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/80">
                        <span className="text-zinc-500 dark:text-zinc-400">
                          Store Password:
                        </span>
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {activeItem.storePassword}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyPassword(activeItem.storePassword!)
                          }
                          className="ml-auto rounded border border-zinc-300 px-2 py-0.5 text-[11px] text-zinc-600 transition-colors hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-400 dark:hover:text-zinc-100"
                        >
                          {copiedPass ? "Copied" : "Copy"}
                        </button>
                      </div>
                    )}

                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {activeItem.desc}
                    </p>

                    <p className="pt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {activeItem.stacks.join(" · ")}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="flex flex-col items-start justify-between gap-4 border-t border-zinc-200/80 pt-10 dark:border-zinc-800 sm:flex-row sm:items-center">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Want to build something similar?
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/services"
              className="rounded-full border border-zinc-300 bg-white/75 px-5 py-2 text-xs font-medium tracking-wider text-zinc-800 transition-colors hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              VIEW SERVICES
            </Link>
            <Link
              href="/email"
              className="rounded-full bg-zinc-900 px-5 py-2 text-xs font-medium tracking-wider text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              CONTACT ME
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
