import Link from "next/link";

export function Footer() {
  return (
    <footer id="contact" className="px-4 pb-10 pt-2 sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
            Coooool / cool cool cool / self-made label
          </p>
          <Link
            href="https://www.instagram.com/cooooolandfree?igsh=M2Zodnd6YTZzdGJi&utm_source=qr"
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-col rounded-[1.2rem] bg-[var(--surface)] px-4 py-3 shadow-[var(--shadow)] ring-1 ring-[var(--line)] transition hover:-translate-y-0.5 hover:bg-black hover:text-white"
          >
            <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
              Instagram
            </span>
            <span className="font-[var(--font-display)] text-xl font-semibold tracking-tight">
              @cooooolandfree
            </span>
          </Link>
        </div>
        <p className="font-[var(--font-display)] text-lg font-medium tracking-tight">
          not for corporations
        </p>
      </div>
    </footer>
  );
}
