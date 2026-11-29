import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="display text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-ink-soft">That page is not in the directory.</p>
      <Link href="/settlements" className="btn btn-primary mt-6">
        Browse settlements
      </Link>
    </div>
  );
}
