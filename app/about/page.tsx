import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Manifesto from "@/components/Manifesto";
import Values from "@/components/about/Values";
import Timeline from "@/components/about/Timeline";
import Comparison from "@/components/about/Comparison";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = {
  title: "About",
  description:
    "Alphastrix Digital is a growth studio based in Jabalpur. Meet the team, the values and the story behind the work.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        lines={[
          "Small studio.",
          <>
            <span className="font-serif font-normal italic text-ember">Serious</span> growth.
          </>,
        ]}
        intro="We started in Jabalpur with a simple idea: marketing should be measured by the business it brings in, not by how busy it looks. Five years on, that idea still runs everything we do."
      />
      <Marquee />
      <Manifesto
        label="Our story"
        text="Alphastrix began as a one-person SEO practice helping local clinics and schools get found online. Word spread, clients grew, and the work grew with them. Today we are a tight team of specialists who care about one thing: your numbers going up."
        highlights={["one-person", "found", "specialists", "numbers"]}
      />
      <Values />
      <Stats />
      <Timeline />
      <Comparison />
    </>
  );
}
