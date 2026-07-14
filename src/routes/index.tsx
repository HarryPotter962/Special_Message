import { createFileRoute } from "@tanstack/react-router";
import LoveLetterExperience from "@/components/nikki/LoveLetterExperience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "For Nikki ❤" },
      { name: "description", content: "A handcrafted little gift — read slowly." },
      { property: "og:title", content: "For Nikki ❤" },
      { property: "og:description", content: "A handcrafted little gift — read slowly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <LoveLetterExperience />;
}
