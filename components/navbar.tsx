import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/lib/content";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
        <Link
          href="#top"
          className="inline-flex items-center gap-3 rounded-full bg-[var(--surface)] px-3 py-2 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-full bg-white">
            <Image
              src="/images/logo.png"
              alt="Coooool logo"
              fill
              className="object-cover"
              sizes="36px"
            />
          </div>
          <span className="font-[var(--font-display)] text-sm font-semibold uppercase tracking-[0.24em]">
            Coooool
          </span>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full bg-[var(--surface)] px-2 py-2 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-[var(--muted)] transition hover:bg-black hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
