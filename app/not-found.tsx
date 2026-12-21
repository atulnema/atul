import PageHero from "@/components/PageHero";
import { PillButton } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Error 404"
      lines={[
        "This page",
        <>
          took a <span className="font-serif font-normal italic text-ember">detour.</span>
        </>,
      ]}
      intro="The link may be old or mistyped. Head back home or get in touch and we will point you in the right direction."
    >
      <PillButton href="/">Back to home</PillButton>
    </PageHero>
  );
}
