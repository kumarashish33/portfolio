import { ArrowRight, Brain, Briefcase, Code2, GraduationCap } from "lucide-react";
import Link from "next/link";
import { ButtonLink, Card, Container, IconStat } from "@/components/ui";
import { getContent } from "@/lib/content";
import { learningFocus } from "@/data/learning";
import { personalInfo, skills } from "@/data/personal";
import { projects } from "@/data/projects";

export default function HomePage() {
  const blogs = getContent("blog").slice(0, 2);
  const notes = getContent("notes").slice(0, 2);

  return (
    <>
      <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{personalInfo.role}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-6xl">{personalInfo.name}</h1>
          <p className="mt-4 text-2xl text-muted-foreground">{personalInfo.tagline}</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{personalInfo.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/resume">Resume</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">Contact</ButtonLink>
            <ButtonLink href="/projects" variant="secondary">Projects</ButtonLink>
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-6 shadow-soft">
          <div className="flex aspect-square items-center justify-center rounded-lg bg-[radial-gradient(circle_at_30%_20%,rgba(20,184,166,0.32),transparent_35%),linear-gradient(135deg,#0f172a,#155e75_55%,#f8fafc)] text-center text-6xl font-semibold text-white">
            AK
          </div>
          <div className="mt-5 grid gap-3">
            <IconStat icon={Briefcase} label="Current role" value="Senior Application Engineer" />
            <IconStat icon={GraduationCap} label="Education" value="M.Tech AI & ML" />
            <IconStat icon={Brain} label="Focus" value="AI-ready software systems" />
          </div>
        </div>
      </Container>

      <Container className="grid gap-4 pb-14 md:grid-cols-3">
        {projects.slice(0, 1).map((project) => (
          <Card key={project.slug} className="md:col-span-2">
            <p className="text-sm text-accent">Featured project</p>
            <h2 className="mt-2 text-2xl font-semibold">{project.title}</h2>
            <p className="mt-3 text-muted-foreground">{project.description}</p>
            <Link href={`/projects/${project.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
              Read case study <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>
        ))}
        <Card>
          <p className="text-sm text-accent">Current learning focus</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {learningFocus.current.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Card>
      </Container>

      <Container className="grid gap-4 pb-14 lg:grid-cols-2">
        <Card>
          <h2 className="text-2xl font-semibold">Latest Technical Blogs</h2>
          <div className="mt-4 space-y-4">
            {blogs.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block rounded-md border border-border p-4 hover:border-accent">
                <p className="text-sm text-accent">{post.category}</p>
                <h3 className="mt-1 font-semibold">{post.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{post.description}</p>
              </Link>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-2xl font-semibold">Recent Learning Notes</h2>
          <div className="mt-4 space-y-4">
            {notes.map((note) => (
              <Link key={note.slug} href={`/notes/${note.slug}`} className="block rounded-md border border-border p-4 hover:border-accent">
                <p className="text-sm text-accent">{note.category}</p>
                <h3 className="mt-1 font-semibold">{note.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{note.description}</p>
              </Link>
            ))}
          </div>
        </Card>
      </Container>

      <Container className="pb-16">
        <Card>
          <div className="flex items-center gap-3">
            <Code2 className="h-5 w-5 text-accent" />
            <h2 className="text-2xl font-semibold">Skills Overview</h2>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {skills.map((group) => (
              <div key={group.group}>
                <h3 className="font-semibold">{group.group}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{group.items.join(", ")}</p>
              </div>
            ))}
          </div>
        </Card>
      </Container>
    </>
  );
}
