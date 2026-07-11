import { Card, Container, PageHeader } from "@/components/ui";
import { achievements } from "@/data/timeline";

export default function AchievementsPage() {
  return (
    <>
      <PageHeader eyebrow="Achievements" title="Milestones across work, learning, and projects." description="A structured tracker for professional awards, certifications, promotions, academic achievements, and project milestones." />
      <Container className="grid gap-4 pb-16 md:grid-cols-2">
        {achievements.map((achievement) => (
          <Card key={achievement.title}>
            <p className="text-sm text-accent">{achievement.category} · {achievement.date}</p>
            <h2 className="mt-2 text-xl font-semibold">{achievement.title}</h2>
            <p className="mt-3 text-muted-foreground">{achievement.description}</p>
          </Card>
        ))}
      </Container>
    </>
  );
}
