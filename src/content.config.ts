import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // The first Tessaly release with the feature on this page, such as
        // v0.1.0. The page shows it under its title. See README.md.
        since: z
          .string()
          .regex(/^v\d+\.\d+\.\d+$/, 'Use a release version such as v0.1.0')
          .optional(),
      }),
    }),
  }),
};
