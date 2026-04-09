import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] bg-[var(--surface)] p-6 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur">
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">
            About
          </p>
          <h2 className="mt-5 font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
            Built by Red and Ayumu.
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-[var(--muted)]">
            One studies molecules. One designs things for a living. Both care
            about street culture, rap, self-expression, and making something
            real with their own hands.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-black px-6 py-8 text-white shadow-[0_28px_80px_rgba(13,13,13,0.18)] sm:px-8">
          <p className="max-w-2xl font-[var(--font-display)] text-3xl font-medium leading-tight sm:text-4xl">
            They did not want jobs with someone else’s mood board attached to
            them. So they hired themselves.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
            Coooool started from a joke Red kept saying out loud: cool cool
            cool. It stayed because it sounded exactly right. A little ironic.
            A little cute. Still serious enough to print on things.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[1.5rem] border border-white/12 bg-white/8 p-5 backdrop-blur">
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-white/60">
                Red
              </p>
              <p className="mt-3 text-sm leading-7 text-white/74">
                molecular biology PhD student
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/12 bg-white/8 p-5 backdrop-blur">
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-white/60">
                Ayumu
              </p>
              <p className="mt-3 text-sm leading-7 text-white/74">
                freelance designer
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-6 right-8 hidden rotate-6 lg:block">
            <div className="relative h-44 w-44 overflow-hidden rounded-[1.5rem] bg-white shadow-[var(--shadow)]">
              <Image
                src="/images/sticker_2.png"
                alt="Sticker accent"
                fill
                className="object-contain p-4"
                sizes="176px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
