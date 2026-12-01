import { once } from 'node:events'
import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createApp } from './app'

const allowedOrigin = 'https://marketplace.example'
const originalCorsOrigin = process.env.CORS_ORIGIN

describe('HTTP application security and health contract', () => {
  let server: Server
  let baseUrl: string

  beforeAll(async () => {
    process.env.CORS_ORIGIN = allowedOrigin
    server = createApp().listen(0, '127.0.0.1')
    await once(server, 'listening')

    const address = server.address() as AddressInfo | null
    if (!address || typeof address === 'string') {
      throw new Error('Test server did not bind to a TCP port')
    }

    baseUrl = `http://127.0.0.1:${address.port}`
  })

  afterAll(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()))
    })

    if (originalCorsOrigin === undefined) {
      delete process.env.CORS_ORIGIN
    } else {
      process.env.CORS_ORIGIN = originalCorsOrigin
    }
  })

  it('returns a healthy JSON response with an ISO timestamp', async () => {
    const response = await fetch(`${baseUrl}/health`)
    const body = (await response.json()) as { status: string; ts: string }

    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toContain('application/json')
    expect(body.status).toBe('ok')
    expect(Number.isNaN(Date.parse(body.ts))).toBe(false)
  })

  it('allows the configured frontend origin through CORS', async () => {
    const response = await fetch(`${baseUrl}/health`, {
      headers: { Origin: allowedOrigin },
    })

    expect(response.headers.get('access-control-allow-origin')).toBe(allowedOrigin)
  })

  it('does not reflect an unconfigured request origin in CORS headers', async () => {
    const response = await fetch(`${baseUrl}/health`, {
      headers: { Origin: 'https://attacker.example' },
    })

    expect(response.headers.get('access-control-allow-origin')).toBe(allowedOrigin)
    expect(response.headers.get('access-control-allow-origin')).not.toBe('https://attacker.example')
  })

  it('sets baseline Helmet security headers', async () => {
    const response = await fetch(`${baseUrl}/health`)

    expect(response.headers.get('x-content-type-options')).toBe('nosniff')
    expect(response.headers.get('x-frame-options')).toBe('SAMEORIGIN')
  })
})
