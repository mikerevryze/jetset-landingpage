// src/lib/analytics.js
// Single event emitter. POSTs JSON to LINKS.analyticsEndpoint when set,
// otherwise console.logs the event (stub). Destination is one config constant.

import { LINKS } from '../data/jetset.js'

const ENDPOINT = LINKS.analyticsEndpoint
const isConfigured =
  typeof ENDPOINT === 'string' && ENDPOINT.length > 0 && !ENDPOINT.startsWith('REPLACE_WITH')

export function track(eventName, payload = {}) {
  const event = {
    event: eventName,
    payload,
    ts: Date.now(),
    path: typeof window !== 'undefined' ? window.location.pathname : '',
  }

  if (!isConfigured) {
    // Stub: no endpoint configured yet.
    // eslint-disable-next-line no-console
    console.log('[analytics]', event.event, event.payload)
    return
  }

  try {
    const body = JSON.stringify(event)
    if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
      navigator.sendBeacon(ENDPOINT, body)
    } else {
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {})
    }
  } catch (err) {
    // Never let analytics break the page.
    // eslint-disable-next-line no-console
    console.log('[analytics:error]', err)
  }
}
