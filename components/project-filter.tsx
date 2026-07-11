"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui";
import { projectCategories, projects } from "@/data/projects";

export function ProjectFilter() {
  const [category, setCategory] = useState("All");
  const filtered = useMemo(
    () => projects.filter((project) => category === "All" || project.categories.includes(category)),
    [category]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {projectCategories.map((item) => (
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
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((project) => (
          <Card key={project.slug}>
            <p className="text-sm text-accent">{project.type} · {project.status}</p>
            <h2 className="mt-2 text-2xl font-semibold">
              <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                {project.title}
              </Link>
            </h2>
            <p className="mt-3 text-muted-foreground">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
