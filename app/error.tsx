"use client";

import { Container } from "@/components/ui";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 text-muted-foreground">The page could not be rendered. Try again.</p>
      <button type="button" className="mt-6 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground" onClick={reset}>
        Retry
      </button>
    </Container>
  );
}
