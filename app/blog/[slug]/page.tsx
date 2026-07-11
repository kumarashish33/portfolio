import { notFound } from "next/navigation";
import { Markdown } from "@/components/markdown";
import { Container, PageHeader } from "@/components/ui";
import { getContent, getContentItem } from "@/lib/content";

export function generateStaticParams() {
  return getContent("blog").map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getContentItem("blog", slug);
  if (!post) notFound();

  return (
    <>
      <PageHeader eyebrow={`${post.category} · ${post.readingTime}`} title={post.title} description={post.description} />
      <Container className="max-w-4xl pb-16">
        <Markdown body={post.body} />
      </Container>
    </>
  );
}
