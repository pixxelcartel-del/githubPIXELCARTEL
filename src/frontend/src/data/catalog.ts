export type ListingCategory = 'Creature' | 'Artifact' | 'Scene'
export type ListingFilter = ListingCategory | 'All'

export interface DemoListing {
  id: string
  title: string
  creator: string
  category: ListingCategory
  rarity: string
  priceUsd: number
  edition: string
  description: string
  glyph: string
  artworkClass: string
}

export const demoListings: DemoListing[] = [
  {
    id: 'emberwing-scout',
    title: 'Emberwing Scout',
    creator: 'Demo creator 01',
    category: 'Creature',
    rarity: 'Common',
    priceUsd: 12,
    edition: '04 / 40',
    description: 'A bright little guardian from the ash gardens, made for explorers who travel light.',
    glyph: '✦',
    artworkClass: 'bg-gradient-to-br from-amber-300 via-orange-500 to-rose-700',
  },
  {
    id: 'mossbyte-familiar',
    title: 'Mossbyte Familiar',
    creator: 'Demo creator 02',
    category: 'Creature',
    rarity: 'Uncommon',
    priceUsd: 18,
    edition: '12 / 25',
    description: 'A patient forest companion carrying a pocket-sized patch of ancient green.',
    glyph: '◈',
    artworkClass: 'bg-gradient-to-br from-lime-300 via-emerald-500 to-teal-900',
  },
  {
    id: 'starforge-relic',
    title: 'Starforge Relic',
    creator: 'Demo creator 03',
    category: 'Artifact',
    rarity: 'Epic',
    priceUsd: 42,
    edition: '02 / 10',
    description: 'A fragment of a fallen star, recovered from the quiet edge of the map.',
    glyph: '✧',
    artworkClass: 'bg-gradient-to-br from-sky-300 via-violet-600 to-indigo-950',
  },
  {
    id: 'neon-harbor',
    title: 'Neon Harbor',
    creator: 'Demo creator 04',
    category: 'Scene',
    rarity: 'Rare',
    priceUsd: 28,
    edition: '07 / 30',
    description: 'A rain-lit pixel city where the last ferry leaves beneath a violet sky.',
    glyph: '▦',
    artworkClass: 'bg-gradient-to-br from-cyan-300 via-blue-600 to-fuchsia-900',
  },
]

export function filterDemoListings(
  listings: DemoListing[],
  query: string,
  category: ListingFilter,
): DemoListing[] {
  const normalizedQuery = query.trim().toLowerCase()

  return listings.filter((listing) => {
    const matchesCategory = category === 'All' || listing.category === category
    const searchableText = [
      listing.title,
      listing.creator,
      listing.category,
      listing.rarity,
      listing.description,
    ]
      .join(' ')
      .toLowerCase()

    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery))
  })
}
