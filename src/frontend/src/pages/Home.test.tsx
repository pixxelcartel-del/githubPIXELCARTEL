import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import Home from './Home'

describe('Home page', () => {
  it('renders the marketplace identity and launch message', () => {
    const markup = renderToStaticMarkup(createElement(Home))

    expect(markup).toContain('<h1 class="text-4xl font-bold tracking-tight">PixelCartel</h1>')
    expect(markup).toContain('Pixel-art trading card marketplace — coming soon.')
  })
})
