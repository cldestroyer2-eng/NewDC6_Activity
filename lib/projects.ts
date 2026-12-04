export type Project = {
    slug: string;
    name: string;
    description: string;
};

export const projects: Project[] = [
    {
        slug: "coding",
        name: "Coding",
        description: "Web development projects.",
    },
    {
        slug: "mobile-app-development",
        name: "Mobile App Development",
        description: "Mobile app development projects.",
    },
    {
        slug: "game-development",
        name: "Game Development",
        description: "Game development projects.",
    },
];

export function getProject(slug: string) {
    return projects.find((p) => p.slug === slug);
}