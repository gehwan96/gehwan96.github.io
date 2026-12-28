import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";
import { products } from "@/data/profile";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

const month = z.string().regex(/^\d{4}\.(0[1-9]|1[0-2])$/, "YYYY.MM 형식");

/** 프로젝트 1개 = 파일 1개. 본문을 쓰면 /career/<파일 이름>/ 상세 페이지가 생깁니다. */
const career = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/career" }),
  schema: z.object({
    title: z.string(),
    company: z.string().default("NHN Cloud"),
    product: z.enum(products),
    /** end 가 없으면 진행 중 */
    periods: z.array(z.object({ start: month, end: month.optional() })).min(1),
    result: z.string(),
    points: z.array(z.string()).min(1),
    /** 있으면 홈과 이력서의 "대표 프로젝트"에 points 와 함께 나옵니다. */
    project: z
      .object({ title: z.string().optional(), summary: z.string() })
      .optional(),
    /** 문제 해결 과정. order 까지 있으면 홈과 이력서의 "문제 해결 사례"에 나옵니다. */
    caseStudy: z
      .object({
        order: z.number().optional(),
        title: z.string().optional(),
        metric: z
          .object({
            /** 이력서에서 숫자 앞에 붙는 이름 */
            label: z.string(),
            before: z.number().positive(),
            after: z.number().nonnegative(),
            unit: z.string(),
            beforeText: z.string().optional(),
            afterText: z.string().optional(),
            note: z.string(),
          })
          .optional(),
        problem: z.string(),
        decision: z.string(),
        outcome: z.string(),
      })
      .optional(),
  }),
});

export const collections = { posts, pages, career };
