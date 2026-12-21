import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceStack from "@/components/services/ServiceStack";
import Process from "@/components/Process";
import Engagements from "@/components/services/Engagements";
import FAQ from "@/components/FAQ";
import { PillButton } from "@/components/ui";
import { serviceFaqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SEO, local SEO and Google Business Profile, performance ads, web design, brand and social, and AI automation from Alphastrix Digital.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        accent="ember"
        lines={[
          "Six ways we",
          <>
            grow your <span className="font-serif font-normal italic text-ember">business.</span>
          </>,
        ]}
        intro="Pick one service or combine them into a single growth plan. Either way, you get senior specialists, clear targets and reporting that ties every rupee to a result."
      >
        <PillButton href="/contact">Get a custom plan</PillButton>
      </PageHero>
      <ServiceStack />
      <Process />
      <Engagements />
      <FAQ items={serviceFaqs} />
    </>
  );
}
