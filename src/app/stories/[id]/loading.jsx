import Title from "@/Components/Title";

export default function Loading() {
  return (
    <section
      aria-busy="true"
      aria-live="polite"
      className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-neutral-800 border-t-amber-500" />

      <div className="mt-4">
        <Title>Loading...</Title>
      </div>

      <p className="mt-2 text-sm text-neutral-400">
        Fetching your stories and tutorials.
      </p>
    </section>
  );
}