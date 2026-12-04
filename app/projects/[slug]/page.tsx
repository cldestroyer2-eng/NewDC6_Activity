import { notFound } from "next/navigation";
import {getProject, projects} from "@/lib/projects";

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({slug: p.slug,}));
}

export default async function ProjectPage({
    params,
}: PageProps<"/projects/[slug]">) {
   const { slug } = await params;

   await new Promise((resolve) => setTimeout(resolve, 2000));
   if slug
    const project = getProject(slug);

    if (!project) {
        return notFound();
    }
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold">{project.name}</h1>
            <p className="mt-2">{project.description}</p>

            <Link href="/projects" className="underline">
                Back to Projects
            </Link>
        </main>
    );
}