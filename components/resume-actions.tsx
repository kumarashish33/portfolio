"use client";

import { Download, Printer } from "lucide-react";

export function ResumeActions() {
  return (
    <div className="mb-4 flex flex-wrap gap-3 print:hidden">
      <a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm">
        <Download className="h-4 w-4" /> Download Resume
      </a>
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm"
        onClick={() => window.print()}
      >
        <Printer className="h-4 w-4" /> Print
      </button>
    </div>
  );
}
