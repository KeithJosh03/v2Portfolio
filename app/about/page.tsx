import type { Metadata } from "next";
import { AboutComponent } from "@/components/sections/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Self-taught Full Stack Developer and Shopify Theme Engineer based in the Philippines.",
};

export default function AboutPage() {
  return <AboutComponent />;
}
