export function FutureSection() {
  return (
    <section id="future" className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-[2rem] bg-black px-6 py-8 text-white shadow-[0_28px_80px_rgba(13,13,13,0.18)] sm:px-8">
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-white/58">
            Future
          </p>
          <h2 className="mt-5 font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
            Stickers now. Wearable pieces next.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
            The current world is paper, adhesive, small runs, and objects that
            move hand to hand. The direction after that is apparel. Shirts,
            layers, and pieces that feel like the sticker language grew a body.
          </p>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[1.7rem] bg-[var(--surface)] p-6 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
              Current
            </p>
            <p className="mt-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight">
              stickers / postcards
            </p>
          </div>
          <div className="rounded-[1.7rem] bg-[var(--surface)] p-6 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur">
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
              Next
            </p>
            <p className="mt-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight">
              clothing / apparel / wearable pieces
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
