import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="serif text-4xl">Page not found</h1>
      <p className="mt-3 text-muted">
        That address is not part of this capability demonstration.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-teal px-4 py-2 text-sm font-semibold text-white"
      >
        Back to the landing page
      </Link>
    </div>
  );
}
