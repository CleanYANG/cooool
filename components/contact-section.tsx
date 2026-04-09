import Link from "next/link";
import { contactLinks } from "@/lib/content";

export function ContactSection() {
  return (
    <section id="contact" className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto w-full max-w-7xl rounded-[2rem] bg-[var(--surface)] px-6 py-8 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">
              Contact
            </p>
            <h2 className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
              Instagram first. Email works too.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-[var(--muted)]">
              Keep it simple. Say hi, ask about drops, or send something weird.
            </p>
          </div>

          <div className="space-y-4">
            {contactLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col gap-2 rounded-[1.4rem] bg-white px-5 py-5 shadow-[var(--shadow)] ring-1 ring-[var(--line)] transition hover:-translate-y-0.5 hover:bg-black hover:text-white"
              >
                <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
                  {item.label}
                </span>
                <span className="font-[var(--font-display)] text-2xl font-semibold tracking-tight">
                  {item.value}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
