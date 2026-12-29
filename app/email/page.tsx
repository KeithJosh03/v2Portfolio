import type { Metadata } from "next";
import { EmailComponent } from "@/components/sections/email";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a web development or Shopify project with Keith Joshua Salaver.",
};

export default function ContactPage() {
  return <EmailComponent />;
}
