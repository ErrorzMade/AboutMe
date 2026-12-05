import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { themeNames } from './data/themes';

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: [
      '**/*.md',
      '!**/_*',
      '!**/.*/**',
    ],
    /**
     * Two layouts both work, so nothing breaks either way:
     *
     *   a-post.md                        ->  /blog/a-post/
     *   a-post/Whatever You Named It.md  ->  /blog/a-post/
     *
     * When a post sits in its own folder, the FOLDER name becomes the URL.
     * Images can then live beside the post, and the note keeps a readable
     * name in Obsidian instead of every file being called index.
     */
    generateId: ({ entry }) => {
      const parts = entry.split('/');
      const raw = parts.length > 1 ? parts[0] : parts[0].replace(/\.md$/i, '');
      return raw
        .toLowerCase()
        .trim()
        .replace(/[\s_]+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
    },
  }),
  schema: ({ image }) =>
    z.object({
      /**
       * A blank `title:` or `description:` line reads as null. Drafts may
       * leave them blank, so a half-written post never blocks a deploy;
       * the check at the bottom still requires both once draft is false.
       */
      title: z.preprocess((v) => v ?? '', z.string()),
      description: z.preprocess((v) => v ?? '', z.string()),
      date: z.coerce.date(),
      tags: z.preprocess((v) => v ?? [], z.array(z.string())),

      cover: image().optional(),
      coverAlt: z.string().default(''),

      /**
       * Optional per-post look, defined in src/styles/themes.css.
       * Leave it out (or empty) and the post uses the site's own theme.
       * A name that isn't a real theme fails the build instead of
       * quietly rendering plain.
       */
      theme: z.preprocess(
        (v) => (v === '' || v === null ? undefined : v),
        z.enum(themeNames).optional(),
      ),

      draft: z.boolean().default(false),
    }).superRefine((post, ctx) => {
      if (post.draft) return;
      for (const field of ['title', 'description'] as const) {
        if (!post[field].trim()) {
          ctx.addIssue({
            code: 'custom',
            path: [field],
            message: `A published post needs a ${field} (or set draft: true).`,
          });
        }
      }
    }),
});

export const collections = { blog };
