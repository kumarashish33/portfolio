import { ProjectFilter } from "@/components/project-filter";
import { Container, PageHeader } from "@/components/ui";

export default function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title="Project showcase and technical case studies." description="A place for personal, academic, and public professional project summaries with clear boundaries around confidential work." />
      <Container className="pb-16">
        <ProjectFilter />
      </Container>
    </>
  );
}
