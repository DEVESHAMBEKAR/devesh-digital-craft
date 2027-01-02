import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import Portfolio from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Devesh Suryakant Ambekar — AI Engineer, Forward Deployed Engineer & Software Engineer",
      },
      {
        name: "description",
        content:
          "Computer Engineering undergraduate at SPPU (9.3/10.0 CGPA) and Technical Project Lead at Deep Root Studios, bridging full-stack software development, AI data pipelines, and client-facing solution delivery.",
      },
      {
        property: "og:title",
        content: "Devesh Suryakant Ambekar — AI, FDE & Software Engineering Portfolio",
      },
      {
        property: "og:description",
        content:
          "Technical Project Lead at Deep Root Studios, published researcher in explainable AI recommendations, and full-stack builder across Python, C++, React.js, Flutter, Supabase, and AWS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Portfolio />
      <Toaster position="bottom-right" richColors />
    </>
  );
}
