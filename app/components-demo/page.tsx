import LikeButton from "./like-button";

export default function ComponentsDemoPage() {

    console.log('Server component rendered');
    
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Components Demo</h1>
      <p className="mt-2">Server vs Client Components</p>
      <LikeButton />
    </main>
  );
}