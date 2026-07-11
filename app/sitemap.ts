import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getContent } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ashish-kumar.dev";
  const routes = ["", "/about", "/experience", "/projects", "/resume", "/blog", "/notes", "/learning", "/achievements", "/now", "/contact"];
  return [
    ...routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })),
    ...projects.map((project) => ({ url: `${base}/projects/${project.slug}`, lastModified: new Date() })),
    ...getContent("blog").map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: new Date(post.updated ?? post.date) })),
    ...getContent("notes").map((note) => ({ url: `${base}/notes/${note.slug}`, lastModified: new Date(note.updated ?? note.date) }))
  ];
}
