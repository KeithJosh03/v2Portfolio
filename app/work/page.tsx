import type { Metadata } from "next";
import PorfolioComponent from "@/components/sections/portfolio/page";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected Shopify OS 2.0 storefronts, full-stack web applications, and personal projects by Keith Joshua Salaver.",
};

export default function WorkPage() {
  return <PorfolioComponent />;
}
