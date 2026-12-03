import { createFileRoute } from "@tanstack/react-router";
import { HomeHero } from "@/components/avto/HomeHero";
import { AboutSection } from "@/components/avto/AboutSection";
import { BRANDS } from "@/data/brands";
import { CARS } from "@/data/cars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Avto.az — Avtomobili tanı. Tarixini oxu." },
      {
        name: "description",
        content:
          BRANDS.map((b) => b.name).join(", ") + " — klassik və yeni nəsillərin texniki göstəriciləri və tarixçəsi.",
      },
      { property: "og:title", content: "Avto.az — Qlobal Avtomobil Ensiklopediyası" },
      { property: "og:description", content: `${BRANDS.length} marka, ${CARS.length} model və versiya: real fotolar, texniki göstəricilər və müqayisə.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HomeHero />
      <AboutSection />
    </>
  );
}
