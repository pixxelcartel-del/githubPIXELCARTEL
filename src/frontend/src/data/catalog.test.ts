import { describe, expect, it } from 'vitest'
import { demoListings, filterDemoListings } from './catalog'

describe('demo catalog filtering', () => {
  it('returns every listing when no filters are selected', () => {
    expect(filterDemoListings(demoListings, '', 'All')).toHaveLength(4)
  })

  it('matches listing text without case sensitivity or surrounding whitespace', () => {
    const results = filterDemoListings(demoListings, '  EMBERWING  ', 'All')

    expect(results.map((listing) => listing.id)).toEqual(['emberwing-scout'])
  })

  it('filters by listing category', () => {
    const results = filterDemoListings(demoListings, '', 'Artifact')

    expect(results.map((listing) => listing.id)).toEqual(['starforge-relic'])
  })

  it('combines text and category filters and returns no false matches', () => {
    const results = filterDemoListings(demoListings, 'Mossbyte', 'Creature')
    const noMatches = filterDemoListings(demoListings, 'Mossbyte', 'Scene')

    expect(results.map((listing) => listing.id)).toEqual(['mossbyte-familiar'])
    expect(noMatches).toEqual([])
  })

  it('matches creator names', () => {
    const results = filterDemoListings(demoListings, 'demo creator 03', 'All')

    expect(results.map((listing) => listing.id)).toEqual(['starforge-relic'])
  })

  it('matches rarity labels', () => {
    const results = filterDemoListings(demoListings, 'epic', 'All')

    expect(results.map((listing) => listing.id)).toEqual(['starforge-relic'])
  })

  it('matches descriptive text', () => {
    const results = filterDemoListings(demoListings, 'pocket-sized patch', 'All')

    expect(results.map((listing) => listing.id)).toEqual(['mossbyte-familiar'])
  })
})
