import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-14 border-t border-line/70 bg-black/20">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-10 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-orange-300">Mckale Keanu Naidoo</p>
          <p className="mt-3 max-w-md text-sm text-muted">
            Creative Full-Stack Developer | Azure Cloud Builder | UI/UX Enthusiast
          </p>
        </div>
        <div className="md:text-right">
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <Link href="/projects" className="focus-visible-ring text-sm text-muted hover:text-text">
              Projects
            </Link>
            <Link href="/about" className="focus-visible-ring text-sm text-muted hover:text-text">
              About
            </Link>
            <Link href="/contact" className="focus-visible-ring text-sm text-muted hover:text-text">
              Contact
            </Link>
          </div>
          <p className="mt-4 text-xs text-muted">Benoni, Johannesburg • 061 785 8357 • mckale876@icloud.com</p>
        </div>
      </div>
    </footer>
  );
}
