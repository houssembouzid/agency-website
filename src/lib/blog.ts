import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { productSlugs, type ProductSlug } from "./site";

const DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Product this article is a buyer's guide for. */
  product?: ProductSlug;
};

function toMeta(slug: string, data: Record<string, unknown>): PostMeta {
  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date: new Date(data.date as string).toISOString().slice(0, 10),
    product: productSlugs.find((p) => p === data.product),
  };
}

export function getPosts(locale: string): PostMeta[] {
  const dir = path.join(DIR, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return toMeta(f.replace(/\.mdx$/, ""), data);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(locale: string, slug: string) {
  const file = path.join(DIR, locale, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    meta: toMeta(slug, data),
    content,
  };
}
