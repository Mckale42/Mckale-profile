import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line/70 pb-10 pt-8">
      <div className="section-shell flex flex-col gap-5 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-text">Mabluza</p>
          <p className="mt-1">Built with Next.js + TypeScript</p>
        </div>
        <div className="flex items-center gap-4">
          <Link className="hover:text-text focus-ring" href="https://github.com/example">
            GitHub
          </Link>
          <Link className="hover:text-text focus-ring" href="https://www.linkedin.com/">
            LinkedIn
          </Link>
          <Link className="hover:text-text focus-ring" href="https://x.com/">
            X
          </Link>
        </div>
      </div>
    </footer>
  );
}
