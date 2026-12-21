import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/work/WorkGrid";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Alphastrix Digital: SEO, local SEO, performance ads, web design and social media results for real businesses.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        lines={[
          "Results you",
          <>
            can <span className="font-serif font-normal italic text-ember">measure.</span>
          </>,
        ]}
        intro="A look at recent projects across healthcare, education, real estate, retail and more. Filter by industry and open any card for the full story."
      />
      <WorkGrid />
      <Stats />
      <Testimonials />
    </>
  );
}
