import { Card, Container, PageHeader } from "@/components/ui";
import { personalInfo } from "@/data/personal";
import { timeline } from "@/data/timeline";

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="Engineering experience with a growing AI/ML direction." description="A practical profile of my software engineering journey, current enterprise work, postgraduate AI/ML learning, and long-term goals." />
      <Container className="grid gap-6 pb-16 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-2xl font-semibold">{personalInfo.name}</h2>
          <p className="mt-3 text-muted-foreground">{personalInfo.summary}</p>
          <p className="mt-4 text-muted-foreground">I enjoy building software that connects business workflows with reliable backend systems, clear APIs, and practical automation.</p>
        </Card>
        <Card>
          <h2 className="text-2xl font-semibold">Journey</h2>
          <div className="mt-5 space-y-5">
            {timeline.map((item) => (
              <div key={`${item.date}-${item.title}`} className="border-l border-border pl-4">
                <p className="text-sm text-accent">{item.date} · {item.category}</p>
                <h3 className="mt-1 font-semibold">{item.title}</h3>
                <p className="mt-1 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </Container>
    </>
  );
}
