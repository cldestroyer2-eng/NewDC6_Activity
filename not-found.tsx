import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="mt-2">Project not found</h1>
      
      <Link href="/projects" className="text-blue-500 hover:underline">
       Go Home
      </Link>
    </main>
  );
}