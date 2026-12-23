import "server-only";

import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";

export const PUBLIC_CACHE_REVALIDATE_SECONDS = 300;

export const PUBLIC_CACHE_TAGS = {
  all: "public:all",
  home: "public:home",
  site: "public:site",
  projects: "public:projects",
  projectBySlug: (slug: string) => `public:project:${slug}`,
} as const;

type CachedQueryOptions = {
  tags: string[];
  revalidate?: number;
};

export function createCachedQuery<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => Promise<TResult>,
  keyParts: string[],
  options: CachedQueryOptions,
): (...args: TArgs) => Promise<TResult> {
  return unstable_cache(fn, keyParts, {
    tags: [PUBLIC_CACHE_TAGS.all, ...options.tags],
    revalidate: options.revalidate ?? PUBLIC_CACHE_REVALIDATE_SECONDS,
  });
}

type RevalidatePortfolioOptions = {
  tags?: string[];
  paths?: string[];
  projectSlugs?: string[];
};

export function revalidatePublicPortfolioCache(options: RevalidatePortfolioOptions = {}): void {
  const tags = new Set<string>(
    options.tags && options.tags.length > 0 ? options.tags : [PUBLIC_CACHE_TAGS.all],
  );

  for (const slug of options.projectSlugs ?? []) {
    const trimmed = slug.trim();

    if (trimmed) {
      tags.add(PUBLIC_CACHE_TAGS.projectBySlug(trimmed));
    }
  }

  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  const paths = new Set<string>(options.paths ?? ["/", "/projects", "/sitemap.xml"]);

  for (const slug of options.projectSlugs ?? []) {
    const trimmed = slug.trim();

    if (trimmed) {
      paths.add(`/projects/${trimmed}`);
    }
  }

  for (const path of paths) {
    revalidatePath(path);
  }
}
