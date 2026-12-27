import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Year and month, e.g. "2024-09". */
const month = z.string().regex(/^\d{4}-\d{2}$/, 'Use YYYY-MM');
/** End of a period: a month, or "present" for ongoing work. */
const monthOrPresent = z.union([month, z.literal('present')]);

const keyNumber = z.object({
  value: z.string(),
  label: z.string(),
});

const roles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/roles' }),
  schema: z.object({
    employer: z.string(),
    location: z.string().optional(),
    title: z.string(),
    /** Short column label for the skills table. */
    short: z.string(),
    start: month,
    end: monthOrPresent,
    summary: z.string(),
    keyNumbers: z.array(keyNumber).default([]),
    /** Show the full bullet list expanded on load. */
    open: z.boolean().default(false),
    tools: z.array(z.string()).min(1),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    short: z.string(),
    order: z.number(),
    start: month,
    end: monthOrPresent,
    accent: z.enum(['teal', 'green', 'blue']),
    question: z.string(),
    keyNumbers: z.array(keyNumber).default([]),
    /** Headline result; left out until a real figure is supplied. */
    bestResult: keyNumber.optional(),
    did: z.string(),
    outcome: z.string(),
    tools: z.array(z.string()).min(1),
    repo: z.url().optional(),
    visual: z.discriminatedUnion('kind', [
      z.object({
        kind: z.literal('method-grid'),
        methods: z.array(z.string()),
        architectures: z.array(z.string()),
        /** Optional header row grouping architectures, e.g. CNNs vs Vision Transformers. */
        groups: z.array(z.object({ label: z.string(), span: z.number().int().positive() })).optional(),
        /** results[method][architecture] = score text. Only filled with supplied figures. */
        results: z.record(z.string(), z.record(z.string(), z.string())).optional(),
      }),
      z.object({
        kind: z.literal('line-chart'),
        caption: z.string(),
        xLabel: z.string(),
        series: z.array(
          z.object({
            name: z.string(),
            points: z.array(z.object({ x: z.number(), y: z.number() })),
          }),
        ),
      }),
      z.object({
        kind: z.literal('pipeline'),
        steps: z.array(z.string()),
      }),
    ]),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/education' }),
  schema: z.object({
    degree: z.string(),
    institution: z.string(),
    location: z.string().optional(),
    start: z.number().int(),
    end: z.union([z.number().int(), z.literal('present')]),
    courses: z.array(z.string()).default([]),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
    authors: z.array(z.string()).min(1),
    venue: z.string().optional(),
    url: z.url().optional(),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/skills' }),
  schema: z.object({
    group: z.string(),
    order: z.number(),
    items: z.array(z.string()).min(1),
  }),
});

const certificates = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/certificates' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      issuer: z.string(),
      date: month,
      url: z.url().optional(),
      image: image().optional(),
    }),
});

export const collections = { roles, projects, education, publications, skills, certificates };
