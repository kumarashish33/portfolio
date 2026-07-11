import { Card, Container, PageHeader } from "@/components/ui";
import { learningFocus } from "@/data/learning";

export default function LearningPage() {
  const sections = [
    ["Current Topics", learningFocus.current],
    ["Completed Topics", learningFocus.completed],
    ["Courses", learningFocus.courses],
    ["Books", learningFocus.books],
    ["Experiments", learningFocus.experiments],
    ["Goals", learningFocus.goals]
  ] as const;

  return (
    <>
      <PageHeader eyebrow="Learning" title="AI/ML learning journey and engineering growth." description="A living page for current topics, completed work, books, academic subjects, experiments, and goals." />
      <Container className="grid gap-4 pb-16 md:grid-cols-2 lg:grid-cols-3">
        {sections.map(([title, items]) => (
          <Card key={title}>
            <h2 className="text-xl font-semibold">{title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              {items.map((item, index) => (
                <li key={item}>
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-muted text-xs text-foreground">{index + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </Container>
    </>
  );
}
