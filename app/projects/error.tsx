"use client";

export default function Error({
    error,
    retry,
}: { error: Error; retry: () => void}) {
    return (
    <main className="p-8">
        <h1 className="text-2xl font-bold">Error</h1>
        <p className="mt-2 text-red-500">{error.message}</p>
        <button className="mt-4 inline-block underline" onClick={retry}>
            Retry
        </button>
<br></br>
        <button className="mt-4 inline-block underline" onClick={() => window.location.href = "/projects"}>
            Back to Projects
        </button>
    </main>
    )
}