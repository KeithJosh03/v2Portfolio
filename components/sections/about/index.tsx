"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

type SkillCategory = "all" | "frontend" | "backend" | "ai";

const skills = [
  { name: "React", category: "frontend", src: "/skillSVG/reactjs-svgrepo-com.svg" },
  { name: "Next.js", category: "frontend", src: "/skillSVG/nextjs-svgrepo-com.svg", invertInDark: true },
  { name: "TypeScript", category: "frontend", src: "/skillSVG/typescript.png" },
  { name: "JavaScript", category: "frontend", src: "/skillSVG/javascript-svgrepo-com.svg" },
  { name: "Tailwind CSS", category: "frontend", src: "/skillSVG/tailwind-svgrepo-com.svg" },
  { name: "Shopify Liquid", category: "frontend", src: "/skillSVG/shopifyliquid.png" },
  { name: "Laravel", category: "backend", src: "/skillSVG/laravel-svgrepo-com.svg" },
  { name: "PHP", category: "backend", src: "/skillSVG/php-svgrepo-com.svg" },
  { name: "MySQL", category: "backend", src: "/skillSVG/mysql-logo-svgrepo-com.svg" },
  { name: "Postman", category: "backend", src: "/skillSVG/postman-icon-svgrepo-com.svg" },
  { name: "Google Cloud", category: "backend", src: "/skillSVG/gcp-svgrepo-com.svg" },
  { name: "Linux", category: "backend", src: "/skillSVG/linux-svgrepo-com.svg" },
  { name: "GitHub", category: "backend", src: "/skillSVG/github-142-svgrepo-com.svg", invertInDark: true },
  { name: "Antigravity", category: "ai", src: "/skillSVG/antigravity.webp" },
  { name: "Google Stitch", category: "ai", src: "/skillSVG/stitch.png" },
  { name: "Higgsfield", category: "ai", src: "/skillSVG/higgsfield.webp" },
  { name: "Gemini", category: "ai", src: "/skillSVG/gemini.png" },
  { name: "Slack", category: "comms", src: "/skillSVG/slack.png" },
  { name: "MS Teams", category: "comms", src: "/skillSVG/msteams.webp" },
  { name: "WhatsApp", category: "comms", src: "/skillSVG/whatsapp.avif" },
  { name: "ChatGPT", category: "ai", src: "/skillSVG/chatgpt.png" },
  { name: "Cursor", category: "ai", src: "/skillSVG/cursor.svg", invertInDark: true },
] as const;

export const AboutComponent = () => {
  const [skillFilter, setSkillFilter] = useState<SkillCategory>("all");

  const filteredSkills =
    skillFilter === "all"
      ? skills
      : skills.filter((s) => s.category === skillFilter);
  return (
    <main className="bg-grid-pattern min-h-[calc(100vh-4rem)] w-full px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Main 2-Column Editorial Section */}
        <section className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Authentic Bio */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                ABOUT
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
                Keith Joshua Salaver
              </h1>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              <p>
                I&apos;m a self-taught Full Stack Developer and Shopify Theme Engineer
                based in the Philippines. Without a formal degree, I learned by
                building—starting with Vanilla JavaScript, PHP, and MySQL to ship
                real business tools like POS systems, employee portals, and browser
                extensions.
              </p>
              <p>
                Today I help businesses build fast, modern websites and
                e-commerce stores—from custom React, Next.js, and Laravel web apps
                to app-free Shopify Online Store 2.0 storefronts.
              </p>
              <p>
                Coding still feels like solving a good puzzle to me—debugging edge
                cases, refining interfaces, and shipping things that actually help
                your website or online business run better.
              </p>
            </div>
          </div>

          {/* Right: Clean Landscape Workspace Photo */}
          <div className="lg:col-span-6">
            <motion.figure
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-3"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-100 shadow-md dark:border-zinc-800 dark:bg-zinc-900">
                <Image
                  src="/about/computerset.jpeg"
                  alt="Keith Joshua Salaver home workspace"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between font-mono text-xs text-zinc-500 dark:text-zinc-400">
                <span>Philippines (GMT+8)</span>
                <span>Home setup</span>
              </figcaption>
            </motion.figure>
          </div>
        </section>

        {/* Who I Am & How I Work */}
        <section className="grid grid-cols-1 gap-6 border-t border-zinc-200/80 pt-10 dark:border-zinc-800 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200/85 bg-white/85 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              Who I Am
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Detail-oriented and proactive—I pick up new systems quickly and
              turn complex requirements into clean, maintainable code and
              repeatable workflows.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200/85 bg-white/85 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/75">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
              How I Work
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                <span>Process-driven: clean, reusable components and workflows.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                <span>Clear communication: direct updates without the noise.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                <span>Ownership: I anticipate edge cases and follow through.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Quick Facts */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Strengths", value: "Reliable, organized, proactive problem-solver" },
            { label: "Always Learning", value: "Adopting new tools & AI workflows" },
            { label: "Based in", value: "Philippines (GMT+8)" },
            { label: "Music", value: "Keeps me focused while coding" },
            { label: "Computers & Tech", value: "Optimizing setups & workflows" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-zinc-200/80 bg-white/75 p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {item.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {/* Grouped Tech Stack with Icons */}
        <section className="space-y-8 border-t border-zinc-200/80 pt-12 dark:border-zinc-800">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Tech Stack
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Tools &amp; Technologies I Build With
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {(
              [
                { key: "frontend", title: "Frontend & E-Commerce" },
                { key: "backend", title: "Backend & Infrastructure" },
                { key: "ai", title: "AI & Workflow" },
                { key: "comms", title: "Communication" },
              ] as const
            ).map((group) => (
              <div key={group.key} className="space-y-4">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  {group.title}
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {skills
                    .filter((s) => s.category === group.key)
                    .map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.18 }}
                        className="group flex items-center gap-2.5 rounded-xl border border-zinc-200/85 bg-white/95 px-3 py-2.5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/95"
                      >
                        <Image
                          src={skill.src}
                          alt={skill.name}
                          width={24}
                          height={24}
                          className={`h-6 w-6 shrink-0 rounded object-contain ${"invertInDark" in skill && skill.invertInDark
                            ? "dark:invert"
                            : ""
                            }`}
                        />
                        <span className="truncate font-mono text-xs font-medium text-zinc-700 group-hover:text-zinc-900 dark:text-zinc-300 dark:group-hover:text-white">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
