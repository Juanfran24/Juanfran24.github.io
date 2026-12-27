import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const publicUrl = z.url({ protocol: /^https$/ });

export const collections = {
  projects: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/projects' }),
    schema: ({ image }) => z.object({
      title: z.string(),
      summary: z.string(),
      status: z.string(),
      category: z.string(),
      order: z.number().int(),
      stack: z.array(z.string()).min(1),
      image: image().optional(),
      imageAlt: z.string().trim().min(1).optional(),
      video: z.string().regex(/^\/videos\/[\w-]+\.mp4$/).optional(),
      demo: publicUrl.optional(),
      release: publicUrl.optional(),
      releaseLabel: z.string().trim().min(1).optional(),
      repository: publicUrl.optional(),
    }).refine(({ image, imageAlt }) => !image || imageAlt, {
      path: ['imageAlt'],
      message: 'Add alternative text when a project has an image.',
    }).refine(({ video, image }) => !video || image, {
      path: ['image'],
      message: 'Add an image to use as the poster of the video.',
    }),
  }),
};
