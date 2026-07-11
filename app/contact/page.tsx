import Link from "next/link";
import { Mail } from "lucide-react";
import { Card, Container, PageHeader } from "@/components/ui";
import { personalInfo } from "@/data/personal";

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let us connect." description="Professional links and a simple contact interface without adding backend infrastructure yet." />
      <Container className="grid gap-6 pb-16 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-2xl font-semibold">Profiles</h2>
          <div className="mt-4 grid gap-3">
            <Link href={`mailto:${personalInfo.email}`} className="flex items-center gap-3 rounded-md border border-border p-3 hover:border-accent">
              <Mail className="h-4 w-4 text-accent" /> {personalInfo.email}
            </Link>
            {personalInfo.socials.map((social) => (
              <Link key={social.label} href={social.href} className="rounded-md border border-border p-3 hover:border-accent">
                {social.label}
              </Link>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-2xl font-semibold">Message</h2>
          <form className="mt-5 grid gap-4">
            <input className="h-11 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-accent" placeholder="Name" />
            <input className="h-11 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-accent" placeholder="Email" />
            <textarea className="min-h-32 rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" placeholder="Message" />
            <button type="button" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground">Send later via backend</button>
          </form>
        </Card>
      </Container>
    </>
  );
}
