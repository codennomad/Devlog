import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const all = (await getCollection("entries", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );
  return rss({
    title: "Devlog — codennomad",
    description: "A história dos projetos da frota codennomad — decisões, erros e evolução.",
    site: context.site ?? "https://devlog.codennomad.com",
    items: all.map((e) => ({
      title: e.data.title,
      description: e.data.summary,
      pubDate: e.data.date,
      link: `/entries/${e.id}/`,
      categories: e.data.projects,
    })),
  });
}
