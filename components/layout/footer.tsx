import Link from "next/link";
import { personalInfo } from "@/data/personal";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} {personalInfo.name}. Built as a long-term developer hub.</p>
        <div className="flex gap-4">
          {personalInfo.socials.map((item) => (
            <Link key={item.label} href={item.href} className="hover:text-accent">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
