import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "./lib/blog";
import { ARTICLES } from "./lib/os/articles";
import { modulesFor, moduleHref } from "./lib/os/modules";
import { SITE_URL } from "./lib/os/site";

/**
 * THE SITEMAP (/sitemap.xml), built from the same data the pages are built
 * from, so a new post, article or module is listed the moment it ships and a
 * pulled one drops out (2026-12-16; replaces the next-sitemap postbuild, whose
 * committed public/sitemap*.xml went stale between builds).
 *
 * Only pages that answer 200 and are meant to be indexed: nothing that
 * redirects (next.config.ts MOVED) and nothing noindexed (archive, audit,
 * demo, login, start). Posts and articles carry their real updated date.
 * www, matching the canonicals and the apex redirect.
 */
const CORE: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/growth", priority: 0.9 },
  { path: "/operations", priority: 0.9 },
  { path: "/enterprise", priority: 0.9 },
  { path: "/report", priority: 0.9 },
  { path: "/get-started", priority: 0.9 },
  { path: "/industries/elevator", priority: 0.8 },
  { path: "/how-it-works", priority: 0.7 },
  { path: "/why-simpl", priority: 0.7 },
  { path: "/success-stories", priority: 0.7 },
  { path: "/success-stories/network-integrator", priority: 0.7 },
  { path: "/success-stories/support-line", priority: 0.7 },
  { path: "/blog", priority: 0.7 },
  { path: "/faq", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority,
    ...(lastModified ? { lastModified } : {}),
  });
  return [
    ...CORE.map((c) => page(c.path, c.priority)),
    ...[...modulesFor("growth"), ...modulesFor("operations")].map((m) => page(moduleHref(m), 0.8)),
    ...ARTICLES.map((a) => page(`/resources/${a.slug}`, 0.7, a.updated)),
    ...BLOG_POSTS.map((p) => page(`/blog/${p.slug}`, 0.6, p.updated)),
  ];
}
