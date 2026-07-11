import { Container } from "@/components/ui";

export default function Loading() {
  return (
    <Container className="py-16">
      <div className="h-8 w-64 animate-pulse rounded-md bg-muted" />
      <div className="mt-6 h-40 animate-pulse rounded-lg bg-muted" />
    </Container>
  );
}
