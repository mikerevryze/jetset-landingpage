// src/lib/format.js
// Shared formatters. Currency per Section 5.

const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function money(n) {
  const value = Number.isFinite(n) ? n : 0
  return usd.format(Math.round(value))
}

export function num(n) {
  return new Intl.NumberFormat('en-US').format(n)
}

export function round(n) {
  return Math.round(Number.isFinite(n) ? n : 0)
}
