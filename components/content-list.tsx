"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui";
import type { ContentMeta } from "@/types/content";

export function ContentList({ items, basePath, categories }: { items: ContentMeta[]; basePath: string; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        !normalized ||
        [item.title, item.description, item.category, ...item.tags].join(" ").toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, items, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <label className="relative block md:w-96">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <span className="sr-only">Search content</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 w-full rounded-md border border-border bg-card pl-10 pr-3 text-sm outline-none transition focus:border-accent"
            placeholder="Search by title, tag, or category"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-md border px-3 py-2 text-sm transition ${
                category === item ? "border-accent bg-accent text-accent-foreground" : "border-border bg-card text-muted-foreground hover:border-accent"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {filtered.length ? (
        <div className="grid gap-4">
          {filtered.map((item) => (
            <Card key={item.slug}>
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm text-accent">{item.category} · {item.readingTime}</p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    <Link href={`${basePath}/${item.slug}`} className="hover:text-accent">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </div>
                <time className="text-sm text-muted-foreground">{item.date}</time>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <p className="text-muted-foreground">No entries match the current filters.</p>
        </Card>
      )}
    </div>
  );
}
