import { once } from 'node:events'
import type { Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createApp } from './app'

describe('GET /health', () => {
  let server: Server
  let baseUrl: string

  beforeAll(async () => {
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
  })

  it('returns a healthy JSON response with an ISO timestamp', async () => {
    const response = await fetch(`${baseUrl}/health`)
    const body = (await response.json()) as { status: string; ts: string }

    expect(response.status).toBe(200)
    expect(response.headers.get('content-type')).toContain('application/json')
    expect(body.status).toBe('ok')
    expect(Number.isNaN(Date.parse(body.ts))).toBe(false)
  })
})
