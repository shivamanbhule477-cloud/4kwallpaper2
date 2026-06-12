import { MasonryGrid } from "@/components/masonry-grid";
import { TopNav } from "@/components/top-nav";
import { filters, pins } from "@/lib/pins";

export default function HomePage() {
  return (
    <>
      <TopNav />
      <main className="bg-canvas">
        <section
          aria-labelledby="discovery-heading"
          className="mx-auto max-w-[1280px] px-lg py-xl sm:px-xl lg:px-xxl"
        >
          <div className="mb-xl flex flex-col gap-lg md:flex-row md:items-end md:justify-between">
            <div className="max-w-[760px]">
              <p className="mb-sm text-body-sm-strong text-mute">Discover</p>
              <h1
                id="discovery-heading"
                className="text-heading-xl tracking-[-1.2px] text-ink sm:text-display-lg"
              >
                Find your next visual idea
              </h1>
            </div>
            <p className="max-w-[440px] text-body-md text-body">
              Browse photography-led pins by mood, material, place, and color.
            </p>
          </div>

          <nav
            aria-label="Discovery filters"
            className="mb-xl flex gap-sm overflow-x-auto pb-sm"
          >
            {filters.map((filter, index) => (
              <a
                className={
                  index === 0
                    ? "whitespace-nowrap rounded-full bg-ink px-lg py-md text-button-md text-on-dark focus-ring"
                    : "whitespace-nowrap rounded-full bg-surface-card px-lg py-md text-button-md text-ink focus-ring"
                }
                href="#pins"
                key={filter}
              >
                {filter}
              </a>
            ))}
          </nav>

          <MasonryGrid pins={pins} />
        </section>
      </main>

      <footer className="border-t border-hairline bg-canvas px-xl py-xxl text-body-sm text-mute">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-lg sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption-sm">Pinterest-style discovery, 2026</p>
          <nav aria-label="Footer links" className="flex flex-wrap gap-lg">
            <a className="focus-ring rounded-md" href="#pins">
              Explore
            </a>
            <a className="focus-ring rounded-md" href="#pins">
              Collections
            </a>
            <a className="focus-ring rounded-md" href="#pins">
              Privacy
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
