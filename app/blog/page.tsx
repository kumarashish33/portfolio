import { ContentList } from "@/components/content-list";
import { Container, PageHeader } from "@/components/ui";
import { categories, getContent } from "@/lib/content";

export default function BlogPage() {
  const posts = getContent("blog");
  return (
    <>
      <PageHeader eyebrow="Blog" title="Technical writing and long-form engineering notes." description="Polished articles on backend development, AI/ML, system design, Java, Python, cloud, and engineering practice." />
      <Container className="pb-16">
        <ContentList items={posts} basePath="/blog" categories={categories(posts)} />
      </Container>
    </>
  );
}
