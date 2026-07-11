import { ContentList } from "@/components/content-list";
import { Container, PageHeader } from "@/components/ui";
import { categories, getContent } from "@/lib/content";

export default function NotesPage() {
  const notes = getContent("notes");
  return (
    <>
      <PageHeader eyebrow="Notes" title="A personal knowledge base and learning journal." description="Shorter technical notes, digital garden entries, and learning records that are separate from polished blog posts." />
      <Container className="pb-16">
        <ContentList items={notes} basePath="/notes" categories={categories(notes)} />
      </Container>
    </>
  );
}
