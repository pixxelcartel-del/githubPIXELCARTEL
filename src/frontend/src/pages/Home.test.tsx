import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Home from './Home'

describe('Home page', () => {
  it('renders the marketplace collection and clearly labels demo inventory', () => {
    const markup = renderToStaticMarkup(createElement(Home))

    expect(markup).toContain('<h1')
    expect(markup).toContain('Discover pixel art, one card at a time.')
    expect(markup).toContain('Find your next favourite')
    expect(markup).toContain('Mossbyte Familiar')
    expect(markup).toContain('Demo price')
    expect(markup).toContain('aria-label="Search demo listings"')
    expect(markup).toContain('Demo inventory only')
    expect(markup).toContain('No real listings, seller accounts, checkout, or payments')
  })
})
