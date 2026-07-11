import { ResumeActions } from "@/components/resume-actions";
import { Card, Container, PageHeader } from "@/components/ui";
import { experiences } from "@/data/experience";
import { personalInfo, skills } from "@/data/personal";
import { projects } from "@/data/projects";
import { achievements } from "@/data/timeline";

export default function ResumePage() {
  return (
    <>
      <PageHeader eyebrow="Resume" title="Resume-ready professional summary." description="A print-friendly resume page backed by reusable content data." />
      <Container className="pb-16">
        <ResumeActions />
        <Card className="print:border-0 print:shadow-none">
          <h2 className="text-3xl font-semibold">{personalInfo.name}</h2>
          <p className="mt-2 text-accent">{personalInfo.tagline}</p>
          <p className="mt-4 text-muted-foreground">{personalInfo.summary}</p>
          <ResumeSection title="Experience">
            {experiences.map((experience) => (
              <div key={experience.company}>
                <h3 className="font-semibold">{experience.title} · {experience.company}</h3>
                <p className="text-sm text-muted-foreground">{experience.duration} · {experience.location}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {experience.responsibilities.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </ResumeSection>
          <ResumeSection title="Education">
            <p className="text-muted-foreground">M.Tech in Artificial Intelligence and Machine Learning, BITS Pilani WILP - Ongoing</p>
          </ResumeSection>
          <ResumeSection title="Skills">
            <div className="grid gap-3 md:grid-cols-2">
              {skills.map((group) => <p key={group.group} className="text-sm text-muted-foreground"><strong className="text-foreground">{group.group}:</strong> {group.items.join(", ")}</p>)}
            </div>
          </ResumeSection>
          <ResumeSection title="Projects">
            {projects.map((project) => <p key={project.slug} className="text-muted-foreground"><strong className="text-foreground">{project.title}:</strong> {project.description}</p>)}
          </ResumeSection>
          <ResumeSection title="Achievements">
            {achievements.map((achievement) => <p key={achievement.title} className="text-muted-foreground">{achievement.title} - {achievement.description}</p>)}
          </ResumeSection>
        </Card>
      </Container>
    </>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 border-t border-border pt-6">
      <h2 className="mb-3 text-xl font-semibold">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
