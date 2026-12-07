import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ModuleView, { moduleMetadata } from "../module-view";
import { findModule, modulesFor } from "../../lib/os/modules";

export const dynamicParams = false;

export function generateStaticParams() {
  return modulesFor("growth").map((m) => ({ module: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ module: string }> }): Promise<Metadata> {
  const { module: slug } = await params;
  const m = findModule("growth", slug);
  return m ? moduleMetadata(m) : {};
}

export default async function Page({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = await params;
  const m = findModule("growth", slug);
  if (!m) notFound();
  return <ModuleView m={m} />;
}
