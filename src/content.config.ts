import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const blogCollection = defineCollection({
	loader: glob({
		pattern: ["**/*.md", "**/*.mdx"],
		base: "./src/content/blog",
	}),
	schema: z.object({
		title: z.string(),
		// TODO: use z.coerce.date() ?
		date: z.string().transform((str) => new Date(str)),
		draft: z.boolean().optional(),
		projects: z.array(z.string().trim().min(1)).default([]),
		tags: z.array(z.string()).optional(),
		description: z.string().min(1),
		coverImage: z.string().optional(),
		ogImage: z.string().optional(),
		language: z.enum(["en", "da", "is"]).default("en"),
		social: z
			.object({
				bluesky: z.string().optional(),
			})
			.optional(),
	}),
});

const projectCollection = defineCollection({
	loader: glob({
		pattern: ["**/*.md"],
		base: "./src/content/project",
	}),
	schema: z.object({
		title: z.string(),
		description: z.string().trim().min(1).optional(),
		category: z.enum(["apps", "tools", "libraries"]).default("apps"),
		icon: z.string().default("box"),
		yearStart: z.number().int().optional(),
		monthStart: z.number().int().min(1).max(12).optional(),
		yearEnd: z.number().optional(),
		status: z.enum(["active", "paused", "archived"]).optional(),
		blogTag: z.string().optional(),
		github: z.string().optional(),
		tags: z.array(z.string()).optional(),
		url: z.url().optional(),
		hidden: z.boolean().default(false),
	}),
});

export const collections = {
	blog: blogCollection,
	project: projectCollection,
};
