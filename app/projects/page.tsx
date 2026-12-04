import { projects } from "@/lib/projects";
import Link from "next/link";

export const metadata = {
  title: "Projects | Clarke David Murcia",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2x1 font-bold">Projects</h1>
      <ul className="mt-4 space-y-2">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="underline">
              {p.name}
            </Link>
          </li>
        ))}

      </ul>
    </main>
  );
}