import { Card, Container, PageHeader } from "@/components/ui";
import { experiences } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <>
      <PageHeader eyebrow="Experience" title="Enterprise engineering work, summarized responsibly." description="Public professional information only: no confidential code, internal URLs, customer data, private metrics, or proprietary architecture." />
      <Container className="space-y-6 pb-16">
        {experiences.map((experience) => (
          <Card key={experience.company}>
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">{experience.title}</h2>
                <p className="text-accent">{experience.company}</p>
              </div>
              <p className="text-sm text-muted-foreground">{experience.duration} · {experience.location}</p>
            </div>
            <p className="mt-4 text-muted-foreground">{experience.description}</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Section title="Responsibilities" items={experience.responsibilities} />
              <Section title="Achievements" items={experience.achievements} />
              <Section title="Key Learnings" items={experience.learnings} />
              <Section title="Technologies" items={experience.technologies} chips />
            </div>
          </Card>
        ))}
      </Container>
    </>
  );
}

function Section({ title, items, chips = false }: { title: string; items: string[]; chips?: boolean }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      {chips ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {items.map((item) => <span key={item} className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">{item}</span>)}
        </div>
      ) : (
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          {items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      )}
    </div>
  );
}
