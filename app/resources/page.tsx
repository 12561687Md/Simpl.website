import { redirect } from "next/navigation";

/** The blog index lives at /blog (round 3, 2026-12-07). Articles keep their /resources/[slug] addresses. */
export default function ResourcesPage() {
  redirect("/blog");
}
