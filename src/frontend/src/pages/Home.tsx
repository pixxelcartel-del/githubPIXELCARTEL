import { useState } from 'react'
import { demoListings, filterDemoListings, type ListingFilter } from '../data/catalog'

const categories: ListingFilter[] = ['All', 'Creature', 'Artifact', 'Scene']

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ListingFilter>('All')
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null)

  const listings = filterDemoListings(demoListings, query, category)
  const selectedListing = demoListings.find((listing) => listing.id === selectedListingId)

  return (
    <main className="min-h-screen bg-[#080b16] text-slate-100">
      <header className="border-b border-white/10 bg-[#080b16]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="PixelCartel home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500 font-black text-white">
              PC
            </span>
            <span className="text-sm font-black tracking-[0.22em]">PIXELCARTEL</span>
          </a>
          <span className="rounded-full border border-violet-300/30 bg-violet-300/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-violet-200">
            Demo marketplace
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:py-16">
        <section className="grid gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-[#17172e] via-[#11162a] to-[#0c1320] p-8 sm:p-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-violet-300">
              A pixel-art trading post
            </p>
            <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              Discover pixel art, one card at a time.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Browse small-batch worlds, curious creatures, and collectible artifacts from
              independent pixel-art makers.
            </p>
            <a
              href="#collection"
              className="mt-8 inline-flex items-center rounded-full bg-violet-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:ring-offset-2 focus:ring-offset-[#11162a]"
            >
              Explore the collection
              <span className="ml-2" aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              First look
            </p>
            <p className="mt-3 text-5xl font-black tracking-tight">04</p>
            <p className="mt-1 text-sm text-slate-300">curated demo listings</p>
            <div className="mt-6 flex items-center gap-2 text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
              Local preview inventory
            </div>
          </div>
        </section>

        <section id="collection" aria-labelledby="collection-heading" className="mt-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet-300">
                The collection
              </p>
              <h2 id="collection-heading" className="mt-2 text-3xl font-bold tracking-tight">
                Find your next favourite
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Search the demo inventory or narrow it down by type.
              </p>
            </div>

            <div className="w-full lg:max-w-sm">
              <label
                htmlFor="listing-search"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400"
              >
                Search listings
              </label>
              <input
                id="listing-search"
                aria-label="Search demo listings"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try “Mossbyte” or “Rare”"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-300 focus:ring-2 focus:ring-violet-300/20"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={
                  category === item
                    ? 'rounded-full bg-violet-300 px-4 py-2 text-sm font-bold text-slate-950'
                    : 'rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-violet-300/60 hover:text-white'
                }
              >
                {item === 'All' ? 'All cards' : item}
              </button>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-500" aria-live="polite">
            {listings.length} demo {listings.length === 1 ? 'listing' : 'listings'}
          </p>

          {listings.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-white/15 px-6 py-12 text-center">
              <p className="text-lg font-semibold">No cards found</p>
              <p className="mt-2 text-sm text-slate-400">
                Try another search or switch back to all cards.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory('All')
                }}
                className="mt-5 rounded-full border border-violet-300/40 px-4 py-2 text-sm font-semibold text-violet-200 hover:bg-violet-300/10"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {listings.map((listing) => (
                <article
                  key={listing.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827] shadow-xl shadow-black/10"
                >
                  <div
                    className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${listing.artworkClass}`}
                    aria-hidden="true"
                  >
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          'linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)',
                        backgroundSize: '18px 18px',
                      }}
                    />
                    <span className="relative text-7xl font-black text-white drop-shadow-lg">
                      {listing.glyph}
                    </span>
                    <span className="absolute bottom-3 left-3 rounded-full bg-black/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                      Demo art
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      <span>{listing.category}</span>
                      <span>{listing.rarity}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold">{listing.title}</h3>
                    <p className="mt-1 text-xs text-slate-400">by {listing.creator}</p>

                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/10 pt-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                          Demo price
                        </p>
                        <p className="mt-1 text-lg font-bold">{currency.format(listing.priceUsd)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedListingId(listing.id)}
                        className="rounded-full border border-violet-300/40 px-3 py-2 text-xs font-bold text-violet-200 transition hover:bg-violet-300/10 focus:outline-none focus:ring-2 focus:ring-violet-300"
                      >
                        View details
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {selectedListing ? (
          <section
            className="mt-10 grid gap-6 rounded-2xl border border-violet-300/25 bg-violet-300/5 p-6 sm:p-8 md:grid-cols-[1fr_auto]"
            aria-labelledby="selected-listing-heading"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">
                Selected demo listing
              </p>
              <h2 id="selected-listing-heading" className="mt-2 text-2xl font-bold">
                {selectedListing.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                {selectedListing.description}
              </p>
              <p className="mt-4 text-xs text-slate-400">
                {selectedListing.category} · {selectedListing.rarity} · Edition {selectedListing.edition}
              </p>
              <p className="mt-4 text-sm font-semibold text-amber-200">
                Demo only — checkout and payments are disabled.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <p className="text-xs uppercase tracking-[0.14em] text-slate-400">Demo price</p>
              <p className="text-2xl font-black">{currency.format(selectedListing.priceUsd)}</p>
              <button
                type="button"
                onClick={() => setSelectedListingId(null)}
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-white/5"
              >
                Close details
              </button>
            </div>
          </section>
        ) : null}
      </div>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-xs text-slate-500">
        Demo inventory only. No real listings, seller accounts, checkout, or payments are enabled.
      </footer>
    </main>
  )
}
