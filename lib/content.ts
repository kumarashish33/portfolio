import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { ContentMeta } from "@/types/content";

const root = process.cwd();

export function getContent(collection: "blog" | "notes"): Array<ContentMeta & { body: string }> {
  const dir = path.join(root, "content", collection);
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const source = fs.readFileSync(path.join(dir, file), "utf8");
      const { content, data } = matter(source);
      return {
        slug,
        title: String(data.title),
        description: String(data.description),
        date: String(data.date),
        updated: data.updated ? String(data.updated) : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        category: String(data.category),
        readingTime: readingTime(content).text,
        body: content
      };
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getContentItem(collection: "blog" | "notes", slug: string) {
  return getContent(collection).find((item) => item.slug === slug);
}

export function categories(items: ContentMeta[]) {
  return ["All", ...Array.from(new Set(items.map((item) => item.category)))];
}
