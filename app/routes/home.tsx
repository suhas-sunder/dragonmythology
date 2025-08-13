import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  const title =
    "Dragon Mythology – Dragons, Monster Lore, Fantasy Generators, 4K Wallpapers";
  const description =
    "Discover dragons, monster lore, dungeon themes, and worldbuilding tools. Dragon Mythology will feature deep creature guides, fantasy generators, and a curated gallery of high quality dragon wallpapers in 4K and mobile sizes.";
  const canonical = "https://www.dragonmythology.com/";
  return [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content:
        "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
    },
    {
      name: "keywords",
      content:
        "dragons, dragon lore, monster lore, bestiary, fantasy worldbuilding, dungeon themes, fantasy generators, dragon wallpapers, 4K dragon backgrounds, mobile dragon wallpapers, RPG",
    },

    // Open Graph
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: canonical },
    // Replace with a real image when ready
    {
      property: "og:image",
      content: "https://www.dragonmythology.com/og-image.jpg",
    },

    // Twitter
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },

    // Canonical link
    { rel: "canonical", href: canonical } as any,
  ];
}

export function loader({}: Route.LoaderArgs) {
  return {
    message: "A world of dragons is taking shape.",
    lastUpdatedISO: new Date().toISOString(),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const lastUpdated = new Date(loaderData?.lastUpdatedISO ?? Date.now());
  const lastUpdatedDisplay = lastUpdated.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 text-slate-900">
      {/* Skip link */}
      <a href="#content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>

      {/* Top nav with anchors */}
      <header className="mb-10">
        <nav aria-label="Primary">
          <ul className="flex flex-wrap gap-5 text-sm">
            <li>
              <a href="#lore" className="hover:underline">
                Lore
              </a>
            </li>
            <li>
              <a href="#generators" className="hover:underline">
                Generators
              </a>
            </li>
            <li>
              <a href="#wallpapers" className="hover:underline">
                Wallpapers
              </a>
            </li>
            <li>
              <a href="#how-it-works" className="hover:underline">
                How it works
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:underline">
                FAQ
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero */}
      <section id="content" className="mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Dragon Mythology, dragons and monster lore with tools and wallpapers
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-700">
          Explore legendary dragons and mythical beasts. Read creature guides,
          build worlds with fantasy generators, and download high quality dragon
          wallpapers for desktop and mobile.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#wallpapers"
            className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-white"
          >
            Browse wallpapers
          </a>
          <a
            href="#generators"
            className="inline-flex items-center rounded-md border border-slate-300 px-4 py-2"
          >
            See planned generators
          </a>
        </div>
        <p className="mt-3 text-sm text-slate-600" aria-live="polite">
          {loaderData?.message} Last updated {lastUpdatedDisplay}.
        </p>
      </section>

      {/* Lore value props */}
      <section id="lore" aria-labelledby="lore-title" className="mb-12">
        <h2 id="lore-title" className="text-2xl font-bold">
          Dragon and monster lore
        </h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          <li className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold">Bestiary entries</h3>
            <p className="mt-2 text-slate-700">
              Origin stories, habitats, abilities, and cultural meanings for
              dragons across myth and fantasy.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold">Dungeon themes</h3>
            <p className="mt-2 text-slate-700">
              Lair concepts, traps, hoards, and encounters that fit classic
              tabletop and RPG play.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold">Worldbuilding guides</h3>
            <p className="mt-2 text-slate-700">
              Naming patterns, region maps, factions, and travel hooks to make a
              setting feel lived in.
            </p>
          </li>
          <li className="rounded-lg border border-slate-200 p-5">
            <h3 className="font-semibold">Art and inspiration</h3>
            <p className="mt-2 text-slate-700">
              Visual motifs and style notes for eastern, western, and elemental
              dragons.
            </p>
          </li>
        </ul>
      </section>

      {/* Generators */}
      <section id="generators" aria-labelledby="gen-title" className="mb-12">
        <h2 id="gen-title" className="text-2xl font-bold">
          Planned fantasy generators
        </h2>
        <ul className="mt-4 list-disc pl-5 text-slate-700">
          <li>
            Dragon name generator with linguistic roots and elemental variants
          </li>
          <li>Lair idea generator with terrain, hazards, and hoard details</li>
          <li>Encounter builder that balances party level and environment</li>
          <li>Title and epithet generator for ancient dragons and wyrms</li>
        </ul>
      </section>

      {/* Wallpapers */}
      <section id="wallpapers" aria-labelledby="wp-title" className="mb-12">
        <h2 id="wp-title" className="text-2xl font-bold">
          High quality dragon wallpapers
        </h2>
        <p className="mt-3 text-slate-700">
          A curated gallery of dragon themed wallpapers in 4K desktop and mobile
          sizes. Atmospheric scenes, silhouettes over mountains, cavern lairs,
          and close portraits. Free personal use downloads will be offered.
          Attribution is appreciated.
        </p>
        {/* Placeholder grid; replace hrefs and thumbnails when ready */}
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <a
            href="/wallpapers/ancient-red"
            className="group block rounded-lg border border-slate-200 p-4 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <div
              className="aspect-[16/9] rounded bg-slate-100"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-semibold group-hover:underline">
              Ancient Red over Ember Peaks
            </h3>
            <p className="text-sm text-slate-600">
              4K, 2560×1440, 1080p, iPhone and Android sizes
            </p>
          </a>
          <a
            href="/wallpapers/moonlit-sky"
            className="group block rounded-lg border border-slate-200 p-4 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <div
              className="aspect-[16/9] rounded bg-slate-100"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-semibold group-hover:underline">
              Moonlit Sky and Silver Wyrm
            </h3>
            <p className="text-sm text-slate-600">
              4K, ultrawide, tablet, mobile
            </p>
          </a>
          <a
            href="/wallpapers/cavern-lair"
            className="group block rounded-lg border border-slate-200 p-4 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <div
              className="aspect-[16/9] rounded bg-slate-100"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-semibold group-hover:underline">
              Cavern Lair with Hoard Glow
            </h3>
            <p className="text-sm text-slate-600">
              4K, 1440p, surface duo, iPad
            </p>
          </a>
        </div>

        <div className="mt-4 text-sm text-slate-600">
          <p>
            <strong>Licensing:</strong> Personal use is allowed. Do not resell
            or redistribute the files. Commercial use will require permission.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" aria-labelledby="how" className="mb-12">
        <h2 id="how" className="text-2xl font-bold">
          How downloads and tools will work
        </h2>
        <ol className="mt-4 list-decimal pl-5 text-slate-700">
          <li>
            Pick a lore entry, generator, or wallpaper from the sections above.
          </li>
          <li>
            Open the page and follow simple steps to use a tool or select a
            size.
          </li>
          <li>Download a clean file that is ready for desktop or mobile.</li>
          <li>Share feedback to help guide the next set of additions.</li>
        </ol>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="mb-16">
        <h2 id="faq-title" className="text-2xl font-bold">
          Frequently asked questions
        </h2>
        <div className="mt-6 space-y-5">
          <details>
            <summary className="cursor-pointer font-semibold">
              Are the wallpapers free
            </summary>
            <p className="mt-2 text-slate-700">
              Yes, personal use downloads will be free. Commercial use will need
              permission.
            </p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold">
              What sizes will be available
            </summary>
            <p className="mt-2 text-slate-700">
              3840×2160 4K, 2560×1440, 1920×1080, common ultrawide formats, and
              popular mobile sizes.
            </p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold">
              Will there be generators for names and lairs
            </summary>
            <p className="mt-2 text-slate-700">
              Yes. Name, lair, and encounter generators are planned. More tools
              will follow.
            </p>
          </details>
          <details>
            <summary className="cursor-pointer font-semibold">
              Can I request a wallpaper theme
            </summary>
            <p className="mt-2 text-slate-700">
              Requests will open after the first set of releases. You can vote
              on themes and styles.
            </p>
          </details>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 pt-6 text-sm text-slate-600">
        <p>
          © {new Date().getFullYear()} Dragon Mythology. All rights reserved.
        </p>
      </footer>

      {/* JSON-LD schema: WebSite, CollectionPage for wallpapers, Breadcrumbs, FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Dragon Mythology",
              url: "https://www.dragonmythology.com/",
              inLanguage: "en",
              description:
                "Dragons and monster lore, dungeon themes, fantasy generators, and a gallery of high quality dragon wallpapers.",
            },
            {
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: "Dragon Wallpapers",
              url: "https://www.dragonmythology.com/wallpapers",
              isPartOf: { "@type": "WebSite", name: "Dragon Mythology" },
              about: ["dragons", "fantasy art", "wallpapers", "backgrounds"],
              hasPart: [
                {
                  "@type": "CreativeWork",
                  name: "Ancient Red over Ember Peaks",
                },
                {
                  "@type": "CreativeWork",
                  name: "Moonlit Sky and Silver Wyrm",
                },
                {
                  "@type": "CreativeWork",
                  name: "Cavern Lair with Hoard Glow",
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.dragonmythology.com/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Wallpapers",
                  item: "https://www.dragonmythology.com/wallpapers",
                },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Are the wallpapers free",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, personal use downloads will be free. Commercial use requires permission.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What sizes will be available",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "4K 3840×2160, 2560×1440, 1920×1080, ultrawide formats, and common mobile sizes.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Will there be generators for names and lairs",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Name, lair, and encounter generators are planned.",
                  },
                },
              ],
            },
          ]),
        }}
      />
    </main>
  );
}
