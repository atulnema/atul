import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PostList from "@/components/insights/PostList";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical guides on SEO, local SEO, Google Business Profile, ads, web design and AI marketing from the Alphastrix Digital team.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        lines={[
          "Notes from",
          <>
            the <span className="font-serif font-normal italic text-ember">front line.</span>
          </>,
        ]}
        intro="Straightforward advice on search, ads, websites and AI, written from what we see working for clients every week. No fluff, no recycled listicles."
      />
      <PostList />
    </>
  );
}
