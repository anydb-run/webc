import { afterEach, describe, expect, test } from 'bun:test'
import Dim3d from '../ui/Dim3d/_.js'
import { makeDomShim } from './helper/dom.js'

afterEach(() => {
  delete globalThis.document
})

describe('Dim3d engineering callout overlay', () => {
  test('mounts lazily, counts up with two decimals, avoids redundant writes, and unmounts cleanly', () => {
    const doc = makeDomShim()
    globalThis.document = doc
    const host = doc.body,
      [update, unmount] = Dim3d(
        host,
        [
          [40.4, -8.5, 13.85, 0],
          [-40, 38.2, 18, 0, 'Ø ']
        ],
        { span: 128, ink: [0.1, 0.3, 0.8] }
      )

    // Hidden initially -> nothing mounted
    expect(update([0, 0], 2, 1)).toBe(false)
    expect(host.children.length).toBe(0)

    // Halfway reveal -> counts up and slides in
    expect(update([0.5, 0], 2, 1)).toBe(true)
    expect(host.children.length).toBe(1)
    const svg = host.children[0],
      [first, second] = svg.children
    expect(svg.getAttribute('data-3d')).toBe('svg')
    expect(first.textContent).toBe('13.85')
    expect(second.textContent).toBe('')
    expect(Number(first.style.opacity)).toBeCloseTo(0.5, 2)

    // Identical state -> no DOM churn
    expect(update([0.5, 0], 2, 1)).toBe(false)

    // Full reveal -> exact scaled values with prefix, no unit
    expect(update([1, 1], 3.125, 1)).toBe(true)
    expect(first.textContent).toBe('43.28')
    expect(second.textContent).toBe('Ø 56.25')

    // Hide all -> detached cleanly
    expect(update([0, 0], 3.125, 0)).toBe(false)
    expect(host.children.length).toBe(0)

    // Re-mount and idempotent unmount
    expect(update([1, 1], 2, 1)).toBe(true)
    expect(host.children.length).toBe(1)
    unmount()
    unmount()
    expect(host.children.length).toBe(0)
  })

  test('tracks alpha independently of progress, snaps at 0.99, and guards short prog_li', () => {
    const doc = makeDomShim()
    globalThis.document = doc
    const host = doc.body,
      [update, unmount] = Dim3d(
        host,
        [
          [10, 20, 10, 0],
          [30, 40, 20, 0]
        ],
        { span: 128, ink: [0.1, 0.3, 0.8] }
      )

    // Inverse simultaneous p / alpha change keeping p*alpha == 0.5 must still update
    expect(update([1, 0], 1, 0.5)).toBe(true)
    const [first, second] = host.children[0].children
    expect(first.textContent).toBe('10.00')
    expect(second.textContent).toBe('')
    expect(Number(first.style.opacity)).toBeCloseTo(0.5, 2)

    expect(update([0.5, 0], 1, 1)).toBe(true)
    expect(first.textContent).toBe('5.00')
    expect(Number(first.style.opacity)).toBeCloseTo(0.5, 2)

    // Snap threshold: 0.989 stays un-snapped, 0.99 snaps to exact final value
    expect(update([0.989, 0], 1, 1)).toBe(true)
    expect(first.textContent).toBe('9.89')
    expect(update([0.99, 0], 1, 1)).toBe(true)
    expect(first.textContent).toBe('10.00')

    // Short prog_li must not produce NaN text
    expect(update([0.5], 1, 1)).toBe(true)
    expect(first.textContent).toBe('5.00')
    expect(second.textContent).toBe('')

    unmount()
    expect(host.children.length).toBe(0)
  })
})
