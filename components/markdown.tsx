import { Card } from "@/components/ui";

export function Markdown({ body }: { body: string }) {
  const blocks = body.split(/\n{2,}/);
  return (
    <article className="space-y-4">
      {blocks.map((block, index) => {
        if (block.startsWith("## ")) {
          return <h2 key={index} className="pt-6 text-2xl font-semibold">{block.replace("## ", "")}</h2>;
        }
        if (block.startsWith("### ")) {
          return <h3 key={index} className="pt-4 text-xl font-semibold">{block.replace("### ", "")}</h3>;
        }
        if (block.startsWith("```")) {
          return (
            <pre key={index} className="overflow-x-auto rounded-lg border border-border bg-slate-950 p-4 text-sm text-slate-100">
              <code>{block.replace(/```[a-z]*\n?|\n?```/g, "")}</code>
            </pre>
          );
        }
        if (block.startsWith("> ")) {
          return <Card key={index} className="border-l-4 border-l-accent text-muted-foreground">{block.replace(/^> /gm, "")}</Card>;
        }
        if (block.startsWith("- ")) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6 text-muted-foreground">
              {block.split("\n").map((line) => <li key={line}>{line.replace("- ", "")}</li>)}
            </ul>
          );
        }
        return <p key={index} className="leading-8 text-muted-foreground">{block}</p>;
      })}
    </article>
  );
}
