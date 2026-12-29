import type { Metadata } from "next";
import ServicesComponent from "@/components/sections/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom web applications, Shopify OS 2.0 theme engineering, Google Stitch UI/UX design, and AI product media.",
};

export default function ServicesPage() {
  return <ServicesComponent />;
}

