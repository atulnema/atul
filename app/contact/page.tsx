import type { Metadata } from "next";
import Contact from "@/components/Contact";
import ContactDetails from "@/components/contact/ContactDetails";
import NextSteps from "@/components/contact/NextSteps";
import FAQ from "@/components/FAQ";
import { contactFaqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Alphastrix Digital. Book a free strategy call for SEO, ads, web design, social or AI and hear back within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <Contact />
      <ContactDetails />
      <NextSteps />
      <FAQ items={contactFaqs} label="Before you write" title="Quick" accent="answers." />
    </>
  );
}
