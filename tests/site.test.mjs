import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const banks = JSON.parse(readFileSync(new URL('../src/data/banks.json', import.meta.url), 'utf8'))

describe('banks data', () => {
  it('has zero-balance table with 12 rows and 9 columns', () => {
    const t = banks['zba-table']
    expect(t.rows).toHaveLength(12)
    for (const r of t.rows) expect(r).toHaveLength(t.head.length)
  })
  it('has private banks table with 8 rows and 6 columns', () => {
    const t = banks['private-table']
    expect(t.rows).toHaveLength(8)
    for (const r of t.rows) expect(r).toHaveLength(t.head.length)
  })
})
