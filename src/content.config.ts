import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Cada entrada do devlog é um arquivo .md em src/content/entries/.
const entries = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/entries" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    // codinomes dos projetos que a entrada toca (p/ filtrar por projeto)
    projects: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { entries };
