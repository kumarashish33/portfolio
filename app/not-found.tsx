import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold">Page not found</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">This page is not available yet, or the link has changed.</p>
      <div className="mt-8"><ButtonLink href="/">Back home</ButtonLink></div>
    </Container>
  );
}
