import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = {
  title: "Projects | Clarke David Murcia",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}
