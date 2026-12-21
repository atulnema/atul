import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/work/WorkGrid";
import WorkComingSoon from "@/components/work/WorkComingSoon";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import { show } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description: show.caseStudies
    ? "Case studies from Alphastrix Digital: SEO, local SEO, performance ads, web design and social media results for real businesses."
    : "The industries Alphastrix Digital works with, from healthcare and education to real estate, retail and hospitality.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow={show.caseStudies ? "Selected work" : "Our work"}
        lines={[
          "Results you",
          <>
            can <span className="font-serif font-normal italic text-ember">measure.</span>
          </>,
        ]}
        intro={
          show.caseStudies
            ? "A look at recent projects across healthcare, education, real estate, retail and more. Filter by industry and open any card for the full story."
            : "We work with clinics, schools, property developers, retailers and local businesses. Detailed case studies are on their way."
        }
      />
      {show.caseStudies ? <WorkGrid /> : <WorkComingSoon />}
      <Stats />
      {show.testimonials && <Testimonials />}
    </>
  );
}
