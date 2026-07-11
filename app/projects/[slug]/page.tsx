import { notFound } from "next/navigation";
import { ButtonLink, Card, Container, PageHeader } from "@/components/ui";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageHeader eyebrow={`${project.type} project`} title={project.title} description={project.description} />
      <Container className="grid gap-6 pb-16 lg:grid-cols-[0.75fr_1.25fr]">
        <Card>
          <p className="text-sm text-accent">{project.status} · {project.timeline}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => <span key={tech} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">{tech}</span>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repository ? <ButtonLink href={project.repository} variant="secondary">GitHub</ButtonLink> : null}
            {project.demo ? <ButtonLink href={project.demo} variant="secondary">Live Demo</ButtonLink> : null}
          </div>
        </Card>
        <div className="space-y-6">
          <CaseSection title="Business Problem" items={[project.businessProblem]} />
          <CaseSection title="My Role" items={[project.role]} />
          <CaseSection title="Engineering Approach" items={project.engineeringApproach} />
          <CaseSection title="Features" items={project.features} />
          <CaseSection title="Challenges" items={project.challenges} />
          <CaseSection title="Learnings" items={project.learnings} />
          <CaseSection title="Future Improvements" items={project.future} />
        </div>
      </Container>
    </>
  );
}

function CaseSection({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <h2 className="text-xl font-semibold">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </Card>
  );
}
