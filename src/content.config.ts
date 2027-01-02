import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const apps = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/apps' }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    tagline: z.string(),
    summary: z.string(),
    category: z.enum(['mobile', 'desktop', 'cross-platform']),
    platforms: z.array(z.string()),
    status: z.enum(['live', 'review', 'beta', 'open-source']),
    statusLabel: z.string(),
    accent: z.string().default('#D4C09B'),
    icon: z.string(),
    heroImage: z.string(),
    featured: z.boolean().default(true),
    order: z.number().default(10),
    priceLabel: z.string().default('무료'),
    applicationCategory: z.string().default('UtilitiesApplication'),
    updatedAt: z.coerce.date(),
    privacyPath: z.string(),
    supportPath: z.string(),
    links: z
      .object({
        download: z.string().optional(),
        downloadLabel: z.string().optional(),
        checksum: z.string().optional(),
        appStore: z.string().url().optional(),
        oneStore: z.string().url().optional(),
        googlePlay: z.string().url().optional(),
        github: z.string().url().optional(),
        releases: z.string().url().optional(),
      })
      .default({}),
    highlights: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ),
    screenshots: z.array(
      z.object({
        src: z.string(),
        alt: z.string(),
        caption: z.string(),
        orientation: z.enum(['portrait', 'landscape']).default('portrait'),
      })
    ),
    promoVideo: z
      .object({
        src: z.string(),
        poster: z.string().optional(),
        title: z.string().default('샘플 영상 미리보기'),
        description: z.string().optional(),
        caption: z.string(),
      })
      .optional(),
    keywords: z.array(z.string()).default([]),
  }),
});

const releases = defineCollection({
  loader: glob({ pattern: '*/releases/*.md', base: './src/content/apps' }),
  schema: z.object({
    app: z.string(),
    appName: z.string(),
    version: z.string(),
    build: z.string().optional(),
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    channel: z.enum(['stable', 'review', 'beta', 'open-source']).default('stable'),
    channelLabel: z.string().default('정식 출시'),
    highlights: z.array(z.string()).min(1),
  }),
});

const notices = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notices' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    app: z.string().default('emcalab'),
    appLabel: z.string().default('EmcaLab'),
    type: z.enum(['notice', 'policy', 'update']).default('notice'),
    pinned: z.boolean().default(false),
  }),
});

export const collections = { apps, releases, notices };
