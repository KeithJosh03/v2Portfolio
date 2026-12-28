"use client";

import React, { useState } from "react";

const EMAIL_ADDRESS = "keithjoshuasalaver@gmail.com";

const serviceOptions = [
  "Custom Web App (Next.js / React)",
  "Full-Stack / API (Laravel / MySQL)",
  "Shopify OS 2.0 & Liquid",
  "Speed Audit / Maintenance",
] as const;

const budgetOptions = ["<$500", "$500 – $1.5k", "$1.5k – $3k", "$3k+"] as const;

export const EmailComponent = () => {
  const [selectedService, setSelectedService] = useState<string>(serviceOptions[0]);
  const [selectedBudget, setSelectedBudget] = useState<string>(budgetOptions[1]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [storeUrl, setStoreUrl] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `[${selectedService}] Project Inquiry from ${name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nService: ${selectedService}\nBudget: ${selectedBudget}\nStore/URL: ${storeUrl || "N/A"}\n\n${message}`
    );
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="bg-grid-pattern min-h-[calc(100vh-4rem)] w-full px-6 py-16 sm:px-10">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Left: Client Value Prop & What Happens Next */}
        <section className="space-y-8 lg:col-span-5">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              START A PROJECT
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl sm:leading-[1.12]">
              Let&apos;s build something that converts.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              Need a custom web application, a full-stack Laravel/Next.js build,
              or a fast Shopify OS 2.0 storefront? Share your brief or URL and
              I&apos;ll reply within 24 hours.
            </p>
          </div>

          {/* What happens next */}
          <div className="space-y-3 border-t border-zinc-200/80 pt-6 dark:border-zinc-800">
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              What happens next
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-zinc-400">01.</span>
                <span>Free review of your brief, repo, or store URL</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-zinc-400">02.</span>
                <span>Clear fixed-scope or retainer quote within 24h</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-mono text-xs text-zinc-400">03.</span>
                <span>Clean, maintainable build in staging</span>
              </li>
            </ul>
          </div>

          {/* Direct Email */}
          <div className="space-y-2 border-t border-zinc-200/80 pt-6 dark:border-zinc-800">
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Direct Email
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="font-mono text-sm font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 dark:text-zinc-100 dark:decoration-zinc-700 dark:hover:decoration-zinc-100"
              >
                {EMAIL_ADDRESS}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rounded-md border border-zinc-300 px-2 py-0.5 font-mono text-[11px] text-zinc-600 transition-colors hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-400 dark:hover:text-zinc-100"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </section>

        {/* Right: Structured Client Intake Form */}
        <section className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:p-8"
          >
            {/* Service Type */}
            <div className="space-y-2.5">
              <label className="block font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                What do you need?
              </label>
              <div className="flex flex-wrap gap-2">
                {serviceOptions.map((service) => {
                  const active = selectedService === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${active
                          ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                          : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300 dark:hover:border-zinc-600"
                        }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Range */}
            <div className="space-y-2.5">
              <label className="block font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Estimated Budget
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {budgetOptions.map((budget) => {
                  const active = selectedBudget === budget;
                  return (
                    <button
                      key={budget}
                      type="button"
                      onClick={() => setSelectedBudget(budget)}
                      className={`rounded-lg border px-3 py-2 font-mono text-xs font-medium transition-colors ${active
                          ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                          : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300 dark:hover:border-zinc-600"
                        }`}
                    >
                      {budget}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs text-zinc-500 dark:text-zinc-400"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs text-zinc-500 dark:text-zinc-400"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-url"
                className="block font-mono text-xs text-zinc-500 dark:text-zinc-400"
              >
                Store or Project URL{" "}
                <span className="text-zinc-400">(optional)</span>
              </label>
              <input
                id="contact-url"
                type="url"
                value={storeUrl}
                onChange={(e) => setStoreUrl(e.target.value)}
                placeholder="https://yourproject.com"
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-xs text-zinc-500 dark:text-zinc-400"
              >
                Project Details
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What are you looking to build or fix, and what is your target timeline?"
                className="w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-400"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-zinc-900 px-6 py-3 text-xs font-medium tracking-wider text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              REQUEST SCOPE &amp; QUOTE →
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};
