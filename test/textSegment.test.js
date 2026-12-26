import { expect, test } from 'bun:test'
import { grapheme, word } from '../ui/textSegment/_.js'
import { tokensOf } from '../ui/textFit/fit.js'

test('language switches preserve outstanding iterators and UTF-16 offsets', () => {
  const first = word('left right', 'en'),
    parts = grapheme('😀e\u0301', 'fr')
  expect(Array.from(word('نص', 'ar'), (p) => p.segment)).toEqual(['نص'])
  expect(Array.from(parts, (p) => p.index)).toEqual([0, 2])
  expect(Array.from(first, (p) => p.index)).toEqual([0, 4, 5])
  expect(Array.from(grapheme('e\u0301', 'bad_tag'))).toHaveLength(1)
})

test('missing segmenter preserves fitting fallback', () => {
  const original = Intl.Segmenter
  try {
    Intl.Segmenter = undefined
    expect(word('a')).toBeUndefined()
    expect(tokensOf('山水', 'zh')).toEqual(['山', '水'])
  } finally {
    Intl.Segmenter = original
  }
})
