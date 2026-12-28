"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

interface SkillNode {
  name: string;
  role: string;
  src: string;
  invertInDark?: boolean;
}

const skillNodes: SkillNode[] = [
  { name: "React", role: "Interactive UI & Components", src: "/skillSVG/reactjs-svgrepo-com.svg" },
  { name: "Next.js", role: "Full-Stack React Framework", src: "/skillSVG/nextjs-svgrepo-com.svg", invertInDark: true },
  { name: "TypeScript", role: "Type-Safe JavaScript", src: "/skillSVG/typescript.png" },
  { name: "Laravel", role: "PHP Backend & APIs", src: "/skillSVG/laravel-svgrepo-com.svg" },
  { name: "Tailwind CSS", role: "Utility-First Styling", src: "/skillSVG/tailwind-svgrepo-com.svg" },
  { name: "JavaScript", role: "Core Web Language", src: "/skillSVG/javascript-svgrepo-com.svg" },
  { name: "PHP", role: "Server-Side Scripting", src: "/skillSVG/php-svgrepo-com.svg" },
  { name: "MySQL", role: "Relational Database", src: "/skillSVG/mysql-logo-svgrepo-com.svg" },
  { name: "Postman", role: "API Testing & Docs", src: "/skillSVG/postman-icon-svgrepo-com.svg" },
  { name: "GitHub", role: "Version Control & CI/CD", src: "/skillSVG/github-142-svgrepo-com.svg", invertInDark: true },
  { name: "Shopify Liquid", role: "E-Commerce Templating", src: "/skillSVG/shopifyliquid.png" },
  { name: "Antigravity", role: "Agentic Coding Assistant", src: "/skillSVG/antigravity.webp" },
  { name: "Google Stitch", role: "AI UI/UX Design", src: "/skillSVG/stitch.png" },
  { name: "ChatGPT", role: "AI Pair Programming", src: "/skillSVG/chatgpt.png" },
  { name: "Cursor", role: "AI-First Code Editor", src: "/skillSVG/cursor.svg", invertInDark: true },
  { name: "Google Cloud", role: "Cloud Infrastructure", src: "/skillSVG/gcp-svgrepo-com.svg" },
  { name: "Linux", role: "Server & Dev Environment", src: "/skillSVG/linux-svgrepo-com.svg" },
];
4
export default function HomePage() {
  const [activeSkill, setActiveSkill] = useState<SkillNode>(skillNodes[0]);

  return (
    <main className="bg-grid-pattern relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden px-6 py-12 sm:px-10">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left: Hero Intro */}
        <section className="relative z-10 flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Keith Joshua Salaver
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Building fast,
            <br />
            thoughtful web apps.
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            Full Stack Developer focused on clean architecture, intuitive interfaces,
            and scalable digital solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              href="/work"
              className="rounded-full bg-zinc-900 px-6 py-2.5 text-xs font-medium tracking-wider text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              VIEW WORK
            </Link>
            <Link
              href="/email"
              className="rounded-full border border-zinc-300 bg-white/75 px-6 py-2.5 text-xs font-medium tracking-wider text-zinc-800 transition-colors hover:bg-white dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              CONTACT ME
            </Link>
          </div>
        </section>

        {/* Right: Rotating Skill Ring + Center Spotlight */}
        <section
          aria-label="Tech Stack"
          className="relative mx-auto flex w-full max-w-[520px] flex-col items-center lg:col-span-6"
        >
          <div className="relative flex h-[380px] w-[380px] items-center justify-center sm:h-[470px] sm:w-[470px]">
            {/* Soft ambient glow */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-80 w-80 rounded-full bg-gradient-to-tr from-amber-200/40 via-indigo-200/35 to-sky-200/40 blur-3xl dark:from-teal-500/20 dark:via-indigo-500/20 dark:to-sky-500/15 sm:h-[420px] sm:w-[420px]" />
            </div>

            {/* Center Spotlight: Active Skill flies here */}
            <div className="relative z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full border border-zinc-200/90 bg-white/90 p-4 text-center shadow-lg backdrop-blur-md dark:border-zinc-700/80 dark:bg-zinc-900/90 sm:h-52 sm:w-52">
              <motion.div
                key={activeSkill.name}
                layoutId={`skill-card-${activeSkill.name}`}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-700/70 dark:bg-zinc-800 sm:h-20 sm:w-20"
              >
                <Image
                  src={activeSkill.src}
                  alt={activeSkill.name}
                  width={56}
                  height={56}
                  className={`h-11 w-11 rounded-md object-contain sm:h-14 sm:w-14 ${activeSkill.invertInDark ? "dark:invert" : ""
                    }`}
                />
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.name}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="mt-2.5 flex flex-col items-center"
                >
                  <span className="font-mono text-xs font-semibold tracking-wider text-zinc-900 dark:text-zinc-100 sm:text-sm">
                    {`<${activeSkill.name}/>`}
                  </span>
                  <span className="mt-0.5 text-[10px] leading-tight text-zinc-500 dark:text-zinc-400 sm:text-[11px]">
                    {activeSkill.role}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slowly rotating ring of skill logos */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-0"
            >
              {/* Dashed ring guide */}
              <div className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-zinc-300/80 dark:border-zinc-700/70 sm:h-[385px] sm:w-[385px]" />

              {skillNodes.map((skill, index) => {
                const angle = (index / skillNodes.length) * 2 * Math.PI - Math.PI / 2;
                const radiusPercent = 41;
                const x = 50 + radiusPercent * Math.cos(angle);
                const y = 50 + radiusPercent * Math.sin(angle);
                const isSelected = activeSkill.name === skill.name;

                return (
                  <div
                    key={skill.name}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className="pointer-events-auto absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    {/* Counter-rotate so logos stay upright */}
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                    >
                      {isSelected ? (
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-zinc-400/70 bg-zinc-200/30 dark:border-zinc-600/70 dark:bg-zinc-800/30 sm:h-14 sm:w-14">
                          <span className="h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-500" />
                        </div>
                      ) : (
                        <motion.button
                          type="button"
                          layoutId={`skill-card-${skill.name}`}
                          onMouseEnter={() => setActiveSkill(skill)}
                          onClick={() => setActiveSkill(skill)}
                          whileHover={{ scale: 1.18 }}
                          whileTap={{ scale: 0.92 }}
                          transition={{ type: "spring", stiffness: 260, damping: 22 }}
                          aria-label={skill.name}
                          className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white/95 shadow-sm backdrop-blur-sm transition-shadow hover:shadow-md dark:border-zinc-700/70 dark:bg-zinc-900/90 sm:h-14 sm:w-14"
                        >
                          <Image
                            src={skill.src}
                            alt={skill.name}
                            width={38}
                            height={38}
                            className={`h-8 w-8 rounded-md object-contain sm:h-9 sm:w-9 ${skill.invertInDark ? "dark:invert" : ""
                              }`}
                          />
                        </motion.button>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
