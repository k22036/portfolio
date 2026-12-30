import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { categories } from "./categories";

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: ({ image }) =>
      z.object({
        title: z.string().min(1),
        category: z.enum(categories.map(({ slug }) => slug)),
        order: z.number().int().positive(),
        summary: z.string().min(1).optional(),
        featured: z.number().int().positive().optional(),
        research: z.boolean().optional(),
        repository: z.url({ protocol: /^https$/ }).optional(),
        screenshots: z
          .array(z.object({ image: image(), alt: z.string().min(1) }))
          .default([]),
      }),
  }),
};
