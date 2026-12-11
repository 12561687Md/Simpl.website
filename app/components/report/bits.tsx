"use client";

import { ArrowUpRight, Printer } from "lucide-react";

/** Small shared pieces for the report, kept here so the view stays readable. */
export function PrintButton() {
  return (
    <button type="button" className="os-btn os-btn--ghost os-btn--sm rp-noprint" onClick={() => window.print()}>
      Print or save as PDF
      <span className="os-btn-arrow" aria-hidden="true"><Printer size={16} strokeWidth={1.75} /></span>
    </button>
  );
}

export function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="rp-src">
      {children} <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}
