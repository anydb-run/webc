import { describe, expect, test } from 'bun:test'
import {
  DAY,
  MONTH,
  YEAR,
  dateOf,
  keyOf,
  normalize,
  pageStart,
  pageStep,
  shift
} from '../ui/InputDate/date.js'

describe('InputDate calendar arithmetic', () => {
  test('preserves precision and rejects rollover, ambiguous and incomplete dates', () => {
    expect(normalize(' 20000229 ', DAY)).toBe('2000-02-29')
    expect(normalize('0099.3.8', DAY)).toBe('0099-03-08')
    expect(normalize('0001/1', MONTH)).toBe('0001-01')
    expect(normalize('9999', YEAR)).toBe('9999')
    for (const text of [
      '1900-02-29',
      '2024-04-31',
      '202411',
      '2028-2/9',
      '2028-1-0',
      '0000-01-01',
      '01/02/2020',
      '2024-12-01Z'
    ])
      expect(normalize(text, DAY)).toBeNull()
    expect(normalize('202412', YEAR)).toBeNull()
    expect(normalize('2024-13', MONTH)).toBeNull()
    expect(normalize('', DAY)).toBe('')
  })

  test('moves between months and years without skipping short months', () => {
    const leap = dateOf('2024-02-29')
    expect(keyOf(pageStep(dateOf('2024-01-31'), DAY, 1), DAY)).toBe(
      '2024-02-29'
    )
    expect(keyOf(pageStep(leap, MONTH, 1), DAY)).toBe('2025-02-28')
    expect(keyOf(shift(dateOf('2024-01-01'), DAY, -1), DAY)).toBe('2023-12-31')
    expect(keyOf(pageStart(leap, DAY), DAY)).toBe('2024-01-29')
    expect(keyOf(pageStart(dateOf('2024-01-01'), DAY), DAY)).toBe('2024-01-01')
    expect(keyOf(pageStep(dateOf('9996'), YEAR, 1), YEAR)).toBe('9999')
  })
})
