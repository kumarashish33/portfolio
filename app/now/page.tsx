import { Card, Container, PageHeader } from "@/components/ui";
import { now } from "@/data/learning";

export default function NowPage() {
  const sections = [
    ["Working On", now.workingOn],
    ["Learning", now.learning],
    ["Building", now.building],
    ["Reading", now.reading],
    ["Exploring", now.exploring]
  ] as const;

  return (
    <>
      <PageHeader eyebrow="Now" title="What I am focused on right now." description="A lightweight personal developer website page for current work, learning, building, reading, and exploration." />
      <Container className="grid gap-4 pb-16 md:grid-cols-2 lg:grid-cols-3">
        {sections.map(([title, items]) => (
          <Card key={title}>
            <h2 className="text-xl font-semibold">{title}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Card>
        ))}
      </Container>
    </>
  );
}
