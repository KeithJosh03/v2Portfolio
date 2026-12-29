"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const webServices = [
  {
    title: "Custom Web Applications",
    summary:
      "Full-stack web apps, dashboards, and internal tools built from scratch with clean TypeScript and modern React.",
    points: [
      "Next.js & React frontend architecture",
      "Tailwind CSS & responsive UI systems",
      "Client portals, POS & business tools",
    ],
    stack: "Next.js · React · TypeScript · Tailwind",
  },
  {
    title: "Backend, APIs & Databases",
    summary:
      "Reliable server-side logic, REST APIs, and relational database design for web apps and third-party integrations.",
    points: [
      "Laravel / PHP backend & authentication",
      "MySQL schema design & query optimization",
      "Webhook, payment & external API syncs",
    ],
    stack: "Laravel · PHP · MySQL · REST APIs",
  },
  {
    title: "Website Redesign",
    summary:
      "Transforming outdated or underperforming websites into modern, fast, and high-converting builds.",
    points: [
      "Modern UI/UX & responsive layout overhaul",
      "Faster load times & cleaner codebase",
      "SEO-safe migration & structure",
    ],
    stack: "Next.js · Tailwind · Redesign",
  },
];

const shopifyServices = [
  {
    title: "Shopify OS 2.0 & Liquid",
    summary:
      "Fast, app-free Shopify storefronts with custom sections, JSON templates, and structured metafields.",
    points: [
      "Bespoke OS 2.0 sections & theme blocks",
      "Metafield-driven product & collection pages",
      "Native AJAX cart drawer without app bloat",
    ],
    stack: "Liquid · OS 2.0 · Vanilla JS · Shopify CLI",
  },
  {
    title: "Speed, SEO & Storefront Maintenance",
    summary:
      "Removing slow third-party scripts, optimizing Core Web Vitals, on-page SEO, and analytics integration to keep production stores running smoothly.",
    points: [
      "Lighthouse & mobile speed optimization",
      "On-page SEO, metadata & analytics setup",
      "Ongoing bug fixes & safe staging updates",
    ],
    stack: "Performance · SEO · Analytics · Git",
  },
];

const aiDesignServices = [
  {
    title: "UI/UX Web Design (Google Stitch)",
    summary:
      "Tell me what you want for your website, theme, or storefront—we'll talk through your vision and I'll design it with Google Stitch before building.",
    points: [
      "Collaborative discovery around your brand & goals",
      "Rapid UI/UX concepts & layout exploration",
      "Clean handoff straight into Next.js or Shopify",
    ],
    stack: "Google Stitch · UI/UX Design · Prototyping",
  },
];

const aiMediaServices = [
  {
    title: "AI Product & Editorial Imagery",
    summary:
      "Generating cohesive, studio-grade product and editorial visuals for Shopify lookbooks, hero banners, and brand campaigns.",
    points: [
      "Consistent brand aesthetic & lighting",
      "Editorial lifestyle & studio scenes",
      "Optimized web assets ready for OS 2.0",
    ],
    stack: "Higgsfield · AI Image Gen · Art Direction",
  },
  {
    title: "Image-to-Video Product Motion",
    summary:
      "Transforming static product and editorial shots into smooth, loopable hero videos and motion assets for storefronts.",
    points: [
      "Seamless image-to-video motion generation",
      "Lightweight MP4 loops for hero & PDP sections",
      "Zero heavy third-party video player bloat",
    ],
    stack: "Higgsfield · Image-to-Video AI · MP4 Optimization",
  },
  {
    title: "Brand Assets, Logos & Banners",
    summary:
      "Custom logos, hero banners, social visuals, and promotional graphics tailored to match your store or web app's identity.",
    points: [
      "Minimalist logos & favicon marks",
      "Hero banners & seasonal campaign graphics",
      "Web-ready SVG, PNG & WebP exports",
    ],
    stack: "AI Visuals · Brand Identity · Web Graphics",
  },
];

const designSamples = [
  {
    title: "Editorial Collection & Lookbook Concept",
    label: "Google Stitch",
    src: "/imageandvideo/stitch-editorial.jpg",
  },
  {
    title: "Luxury Product Detail Page (PDP) Concept",
    label: "Google Stitch",
    src: "/imageandvideo/stitch-pdp.jpg",
  },
];

const mediaSamples = [
  {
    title: "The Belgravia Structured Blazer",
    image: "/imageandvideo/TheBelgraviaStructuredBlazer.jpg",
    video: "/imageandvideo/TheBelgraviaStructuredBlazer.mp4",
  },
  {
    title: "The Mayfair Cashmere Crewneck",
    image: "/imageandvideo/TheMayfairCashmereCrewneck.jpg",
    video: "/imageandvideo/TheMayfairCashmereCrewneck.mp4",
  },
];

const workflow = [
  { step: "01", title: "Scope & Review", desc: "Review your brief, repo, or store URL." },
  { step: "02", title: "Build in Staging", desc: "Clean, testable code in a dev environment." },
  { step: "03", title: "QA & Launch", desc: "Cross-browser testing and smooth deployment." },
];

export default function ServicesPage() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <main className="bg-grid-pattern min-h-[calc(100vh-4rem)] w-full px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Hero */}
        <section className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
            SERVICES
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl sm:leading-[1.12]">
            Web Applications &amp; Shopify Development
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            Custom-coded web apps with Next.js, React, and Laravel, alongside
            fast, app-free Shopify Online Store 2.0 storefronts.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/email"
              className="rounded-full bg-zinc-900 px-6 py-2.5 text-xs font-medium tracking-wider text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              START A PROJECT
            </Link>
            <Link
              href="/work"
              className="text-xs font-medium tracking-wide text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-zinc-100"
            >
              View Work →
            </Link>
          </div>
        </section>

        {/* Track 1: Web Development */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">01</span>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Web Development
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {webServices.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white/85 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/75 sm:p-7"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 border-t border-zinc-100 pt-4 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
                  {service.stack}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Track 2: Shopify Development */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">02</span>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Shopify Development
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {shopifyServices.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white/85 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/75 sm:p-7"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 border-t border-zinc-100 pt-4 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
                  {service.stack}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Track 3: AI UI/UX Web Designing */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">03</span>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              AI UI/UX Web Designing
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {aiDesignServices.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white/85 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/75 sm:p-7"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 border-t border-zinc-100 pt-4 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
                  {service.stack}
                </p>
              </div>
            ))}
          </div>

          {/* Scrollable Google Stitch Design Previews */}
          <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2">
            {designSamples.map((design) => (
              <figure
                key={design.title}
                className="overflow-hidden rounded-2xl border border-zinc-200/85 bg-white/85 p-3 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/75"
              >
                <div className="mb-2 flex items-center justify-between px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                    Scroll to explore ↓
                  </span>
                </div>
                <div className="h-[340px] w-full overflow-y-auto rounded-xl border border-zinc-200/70 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
                  <img
                    src={design.src}
                    alt={design.title}
                    loading="lazy"
                    className="h-auto w-full object-top"
                  />
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">
                    {design.title}
                  </span>
                  <span>{design.label}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Track 4: AI Creative & Product Media */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">04</span>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              AI Creative &amp; Product Media
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {aiMediaServices.map((service) => (
              <div
                key={service.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/85 bg-white/85 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/75 sm:p-7"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {service.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 border-t border-zinc-100 pt-4 font-mono text-[11px] text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
                  {service.stack}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Image-to-Video Showcase */}
          <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2">
            {mediaSamples.map((sample) => {
              const isPlaying = activeVideo === sample.title;
              return (
                <figure
                  key={sample.title}
                  onMouseEnter={() => setActiveVideo(sample.title)}
                  onMouseLeave={() => setActiveVideo(null)}
                  onClick={() =>
                    setActiveVideo(isPlaying ? null : sample.title)
                  }
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-200/85 bg-white/85 p-3 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/75"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
                    <Image
                      src={sample.image}
                      alt={sample.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`object-cover transition-opacity duration-300 ${isPlaying ? "opacity-0" : "opacity-100"
                        }`}
                    />
                    {isPlaying && (
                      <video
                        src={sample.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                    <span className="absolute right-3 top-3 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white backdrop-blur-sm">
                      {isPlaying ? "PLAYING VIDEO" : "HOVER / TAP FOR VIDEO"}
                    </span>
                  </div>

                  <figcaption className="mt-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      {sample.title}
                    </span>
                    <span>Audley &amp; Heir</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* How I Work */}
        <section className="grid grid-cols-1 gap-6 border-t border-zinc-200/80 pt-10 dark:border-zinc-800 md:grid-cols-3">
          {workflow.map((item) => (
            <div key={item.step} className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  {item.step}
                </span>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
