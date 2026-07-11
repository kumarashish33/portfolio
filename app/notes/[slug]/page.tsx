import { notFound } from "next/navigation";
import { Markdown } from "@/components/markdown";
import { Container, PageHeader } from "@/components/ui";
import { getContent, getContentItem } from "@/lib/content";

export function generateStaticParams() {
  return getContent("notes").map((note) => ({ slug: note.slug }));
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getContentItem("notes", slug);
  if (!note) notFound();

  return (
    <>
      <PageHeader eyebrow={`${note.category} · ${note.readingTime}`} title={note.title} description={note.description} />
      <Container className="max-w-4xl pb-16">
        <Markdown body={note.body} />
      </Container>
    </>
  );
}
