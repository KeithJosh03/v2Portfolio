"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTheme } from "@/components/theme-provider";

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/services", label: "SERVICES" },
  { href: "/work", label: "WORK" },
  { href: "/about", label: "ABOUT" },
  { href: "/email", label: "CONTACT" },
];

export const Navbar = () => {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-3 sm:px-8">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4">
        {/* Left: Brand Logo + Subtle Status */}
        <Link
          href="/"
          aria-label="Home"
          className="flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-85"
        >
          <Image
            src="/kj.jpeg"
            alt="KJ Logo"
            width={40}
            height={40}
            priority
            className="h-10 w-10 rounded-xl border border-zinc-200/80 object-cover shadow-sm dark:border-zinc-700/70"
          />
        </Link>

        {/* Center: Floating Glass Pill Nav (Desktop) */}
        <nav className="hidden items-center gap-1 rounded-full border border-zinc-200/90 bg-white/85 p-1 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3 py-1.5 text-[11px] tracking-[0.12em] transition-colors sm:px-4 sm:text-xs ${isActive
                  ? "font-semibold text-white dark:text-zinc-900"
                  : "font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-zinc-100"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Nightmode Toggle + Hire Me CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to night mode"}
            className="relative flex h-7 w-12 items-center rounded-full border border-zinc-300 bg-white/85 p-0.5 shadow-sm backdrop-blur-sm transition-colors duration-300 dark:border-zinc-700 dark:bg-zinc-800"
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-white shadow-sm transition-transform duration-300 dark:bg-zinc-100 dark:text-zinc-900 ${isDark ? "translate-x-5" : "translate-x-0"
                }`}
            >
              {isDark ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3 w-3"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-3 w-3"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              )}
            </span>
          </button>

          <Link
            href="/email"
            className="inline-flex shrink-0 whitespace-nowrap rounded-full bg-zinc-900 px-4 py-1.5 text-[11px] font-medium tracking-wider text-white shadow-sm transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            HIRE ME
          </Link>
        </div>
      </div>

      {/* Mobile Bottom Floating Pill Nav */}
      <nav className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-zinc-200/90 bg-white/90 p-1 shadow-lg backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/90 md:hidden">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] tracking-[0.1em] transition-colors ${isActive
                ? "font-semibold text-white dark:text-zinc-900"
                : "font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill-mobile"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-zinc-100"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
};
