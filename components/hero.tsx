import Image from "next/image";
import { manifesto } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-12 pt-6 sm:px-6 lg:px-10">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div className="relative rounded-[2rem] bg-black px-5 py-8 text-white shadow-[0_28px_80px_rgba(13,13,13,0.24)] sm:px-8 sm:py-10 lg:min-h-[720px] lg:px-10">
          <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.28em] text-white/62">
            <span>Independent label</span>
            <span>Street graphics</span>
            <span>Self-made goods</span>
          </div>

          <div className="mt-10 space-y-2 font-[var(--font-display)] leading-none">
            <p className="text-[18vw] font-semibold tracking-[-0.08em] sm:text-[15vw] lg:text-[9rem]">
              Coooool
            </p>
            <p className="translate-x-[8%] text-[18vw] font-semibold tracking-[-0.08em] text-white/15 sm:text-[15vw] lg:text-[9rem]">
              Coooool
            </p>
            <p className="-translate-y-3 text-[18vw] font-semibold tracking-[-0.08em] text-white/8 sm:text-[15vw] lg:text-[9rem]">
              Coooool
            </p>
          </div>

          <div className="mt-8 max-w-2xl">
            <p className="font-[var(--font-display)] text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
              We hired ourselves.
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/72 sm:text-lg">
              A street-minded creative label built by a biology PhD student and a
              freelance designer. Stickers now. Postcards too. Clothes later. No
              corporate permission needed.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {manifesto.map((line, index) => (
              <span
                key={line}
                className={`rounded-full border border-white/12 px-4 py-2 font-[var(--font-mono)] text-xs uppercase tracking-[0.2em] text-white/82 ${
                  index === 1 ? "bg-white text-black" : "bg-white/8"
                }`}
              >
                {line}
              </span>
            ))}
          </div>

          <div className="pointer-events-none absolute -right-5 top-5 hidden rotate-12 rounded-[1.6rem] bg-[var(--surface-strong)] p-4 text-black shadow-[var(--shadow)] lg:block">
            <div className="relative h-28 w-28 overflow-hidden rounded-[1.2rem]">
              <Image
                src="/images/sticker_3.png"
                alt="Coooool sticker accent"
                fill
                className="object-cover"
                sizes="112px"
              />
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-8 right-8 hidden rounded-full border border-white/12 px-5 py-3 font-[var(--font-mono)] text-xs uppercase tracking-[0.24em] text-white/70 lg:block">
            cool, random, self-made
          </div>
        </div>

        <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="relative overflow-hidden rounded-[2rem] bg-[var(--surface)] p-4 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-white">
              <Image
                src="/images/logo.png"
                alt="Coooool logo artwork"
                fill
                className="object-contain p-6"
                sizes="(max-width: 1024px) 50vw, 28vw"
                priority
              />
            </div>
            <p className="mt-4 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">
              main logo / stamp / badge / wall tag
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
            {["/images/sticker_5.png", "/images/sticker_6.png"].map((src, index) => (
              <div
                key={src}
                className={`relative overflow-hidden rounded-[1.7rem] bg-[var(--surface)] p-3 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur ${
                  index === 0 ? "sm:-rotate-2" : "sm:rotate-2"
                }`}
              >
                <div className="relative aspect-square overflow-hidden rounded-[1.2rem] bg-white">
                  <Image
                    src={src}
                    alt={`Sticker feature ${index + 5}`}
                    fill
                    className="object-contain p-3"
                    sizes="(max-width: 640px) 100vw, 20vw"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
