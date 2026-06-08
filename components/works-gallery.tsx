import Link from "next/link";
import { collections } from "@/lib/content";

export function WorksGallery() {
  return (
    <section id="works" className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto w-full max-w-7xl">
        <div>
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">
            Works
          </p>
          <h2 className="mt-4 max-w-2xl font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
            Collections.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {collections.map((collection, index) => (
            <Link
              key={collection.slug}
              href={collection.href}
              className={`group relative overflow-hidden rounded-[2rem] p-[1px] shadow-[0_28px_70px_rgba(13,13,13,0.08)] transition duration-200 hover:-translate-y-1 ${
                index === 1
                  ? "bg-[linear-gradient(135deg,#111_0%,#6e7bff_100%)]"
                  : "bg-[linear-gradient(135deg,#111_0%,#e7d8b9_100%)]"
              }`}
            >
              <article className="flex h-full min-h-[320px] flex-col justify-between rounded-[calc(2rem-1px)] bg-[var(--surface)] p-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
                      {collection.kicker}
                    </p>
                    <span className="rounded-full bg-black px-3 py-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-white">
                      {collection.status}
                    </span>
                  </div>
                  <h3 className="mt-8 max-w-[10ch] font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
                    {collection.name}
                  </h3>
                </div>

                <div className="mt-10 flex items-end justify-between gap-4 border-t border-[var(--line)] pt-5">
                  <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
                    Enter collection
                  </span>
                  <span className="font-[var(--font-display)] text-3xl font-medium transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
