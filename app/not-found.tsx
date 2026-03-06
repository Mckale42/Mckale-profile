import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-7xl items-center px-4 py-16 md:px-8">
      <div className="glass neon-glow rounded-2xl p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-emerald-300">404</p>
        <h1 className="mt-3 text-3xl font-semibold">This page drifted into the haze.</h1>
        <p className="mt-3 text-sm text-muted">Return to the storefront and keep exploring.</p>
        <Link
          href="/"
          className="focus-visible-ring mt-6 inline-flex rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-black"
        >
          Back Home
        </Link>
      </div>
    </main>
  );
}
