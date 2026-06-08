import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { collections } from "@/lib/content";

type CollectionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return collections.map((collection) => ({
    slug: collection.slug,
  }));
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);

  if (!collection) {
    notFound();
  }

  const isUniverse = collection.slug === "universe";

  return (
    <main
      className={`min-h-screen text-[var(--foreground)] ${
        isUniverse ? "universe-page px-4 py-4 sm:px-6 lg:px-8" : "px-4 py-10 sm:px-6 lg:px-10"
      }`}
    >
      <div
        className={`mx-auto flex flex-col ${
          isUniverse ? "min-h-[calc(100vh-2rem)] max-w-none gap-4" : "w-full max-w-5xl gap-8"
        }`}
      >
        <Link
          href="/#works"
          className={`inline-flex w-fit rounded-full px-4 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] shadow-[var(--shadow)] ring-1 ${
            isUniverse
              ? "relative z-20 bg-white/72 ring-[rgba(13,13,13,0.08)] backdrop-blur-md"
              : "bg-[var(--surface)] ring-[var(--line)]"
          }`}
        >
          Back to works
        </Link>

        <section
          className={`relative overflow-hidden px-6 py-8 shadow-[0_28px_80px_rgba(13,13,13,0.18)] sm:px-8 sm:py-10 ${
            isUniverse
              ? "universe-hero flex min-h-[calc(100vh-6.5rem)] items-center rounded-[2.8rem] border border-[rgba(13,13,13,0.06)] bg-white text-[var(--foreground)]"
              : "bg-black text-white"
          }`}
        >
          {isUniverse ? (
            <>
              <div className="universe-dust" />
              <div className="universe-grid" />
              <div className="universe-glow" />
              <div className="universe-core" />
              <div className="universe-ring universe-ring-one" />
              <div className="universe-ring universe-ring-two" />
              <div className="universe-ring universe-ring-three" />
              <div className="universe-orbit universe-orbit-one" />
              <div className="universe-orbit universe-orbit-two" />
              <div className="universe-orbit universe-orbit-three" />
              <div className="universe-star universe-star-one" />
              <div className="universe-star universe-star-two" />
              <div className="universe-star universe-star-three" />
              <div className="universe-star universe-star-four" />
              <div className="universe-star universe-star-five" />
              <div className="universe-star universe-star-six" />
              <div className="universe-star universe-star-seven" />
              <div className="universe-comet universe-comet-one" />
              <div className="universe-comet universe-comet-two" />
            </>
          ) : null}

          <div
            className={`relative z-10 ${
              isUniverse
                ? "flex w-full flex-col items-center justify-center text-center"
                : ""
            }`}
          >
            {isUniverse ? (
              <div className="relative mx-auto flex w-full max-w-6xl items-center justify-center py-10 lg:min-h-[72vh]">
                <article className="universe-panel universe-panel-main">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.8rem] bg-white">
                    <Image
                      src="/images/universe-June-wallpaper.jpeg"
                      alt="Universe wallpaper"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 80vw, 34vw"
                      priority
                    />
                  </div>
                </article>

                <article className="universe-panel universe-panel-top">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-white">
                    <Image
                      src="/images/universe-zodiac-Jue.jpeg"
                      alt="Universe zodiac artwork"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 48vw, 22vw"
                    />
                  </div>
                </article>

                <article className="universe-panel universe-panel-bottom">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-white">
                    <Image
                      src="/images/universe-june-calender.jpeg"
                      alt="Universe calendar artwork"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 48vw, 20vw"
                    />
                  </div>
                </article>

                <div className="universe-foreground-orbit universe-foreground-orbit-one" />
                <div className="universe-foreground-orbit universe-foreground-orbit-two" />
                <div className="universe-foreground-orbit universe-foreground-orbit-three" />
                <div className="universe-foreground-star universe-foreground-star-one" />
                <div className="universe-foreground-star universe-foreground-star-two" />
                <div className="universe-foreground-star universe-foreground-star-three" />
                <div className="universe-foreground-glow" />
              </div>
            ) : (
              <>
                <h1 className="max-w-[12ch] font-[var(--font-display)] text-5xl font-semibold tracking-tight sm:text-6xl">
                  {collection.name}
                </h1>
                <p
                  className={`mt-6 max-w-2xl text-base leading-8 sm:text-lg ${
                    "text-white/72"
                  }`}
                >
                  {collection.description}
                </p>
                <div className="mt-8 inline-flex rounded-full border border-white/12 px-4 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.24em] text-white/70">
                  {collection.status}
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
