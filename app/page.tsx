import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import BrandFilm from "@/components/BrandFilm";
import Manifesto from "@/components/Manifesto";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Work from "@/components/Work";
import Testimonials from "@/components/Testimonials";
import LatestInsights from "@/components/LatestInsights";
import { show } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <BrandFilm />
      <Manifesto />
      <Services />
      <Stats />
      {show.caseStudies && <Work />}
      <Process />
      {show.testimonials && <Testimonials />}
      <LatestInsights />
    </>
  );
}
