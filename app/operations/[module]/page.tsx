import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ModuleView, { moduleMetadata } from "../../growth/module-view";
import { findModule, modulesFor } from "../../lib/os/modules";

export const dynamicParams = false;

export function generateStaticParams() {
  return modulesFor("operations").map((m) => ({ module: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ module: string }> }): Promise<Metadata> {
  const { module: slug } = await params;
  const m = findModule("operations", slug);
  return m ? moduleMetadata(m) : {};
}

export default async function Page({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = await params;
  const m = findModule("operations", slug);
  if (!m) notFound();
  return <ModuleView m={m} />;
}
