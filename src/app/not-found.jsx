import Link from "next/link";
import Title from "@/Components/Title";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-semibold tracking-widest text-amber-500 uppercase">
        404
      </p>

      <Title>Page Not Found</Title>

      <p className="mt-3 max-w-md text-sm text-neutral-400">
        The page, story, or tutorial you’re looking for doesn’t exist or may
        have been moved.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-500"
        >
          Back to Home
        </Link>
        <Link
          href="/stories"
          className="rounded-md border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-200 transition hover:border-amber-500 hover:text-amber-400"
        >
          Explore Stories
        </Link>
      </div>
    </section>
  );
}