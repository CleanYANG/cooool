import Image from "next/image";
import { stickers } from "@/lib/content";

export function WorksGallery() {
  return (
    <section id="works" className="px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.28em] text-[var(--muted)]">
              Works
            </p>
            <h2 className="mt-4 max-w-2xl font-[var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl">
              Posters on the wall. Stickers in the hand. Small objects with a
              loud point of view.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--muted)] sm:text-base">
            The current drop is stickers and postcards. Treated less like
            products, more like proof that the brand already exists.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-8 sm:grid-rows-[repeat(4,minmax(120px,auto))] lg:grid-cols-9 lg:grid-rows-[repeat(3,minmax(180px,auto))]">
          {stickers.map((sticker) => (
            <article
              key={sticker.src}
              className={`group relative overflow-hidden rounded-[1.8rem] bg-[var(--surface)] p-3 shadow-[var(--shadow)] ring-1 ring-[var(--line)] backdrop-blur transition duration-200 hover:z-10 hover:-translate-y-1 hover:rotate-0 hover:shadow-[0_28px_70px_rgba(13,13,13,0.12)] ${sticker.className}`}
            >
              <div className="relative h-full min-h-[220px] overflow-hidden rounded-[1.35rem] bg-white">
                <Image
                  src={sticker.src}
                  alt={sticker.alt}
                  fill
                  className="object-contain p-4 transition duration-200 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                />
              </div>
              <div className="pointer-events-none absolute left-6 top-5 rounded-full bg-black px-3 py-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.22em] text-white">
                {sticker.title}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
