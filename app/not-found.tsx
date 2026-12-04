import Link from "next/link";

export default function Page() {
  return (
    <main className="px-10 pt-32 max-w-[150ch] mx-auto">
      <h1 className="text-6xl font-bold mb-4">Page not found</h1>
      <Link href="/" className="btn btn-primary">Back to home</Link>
    </main>
  );
}
