import { expect, test } from 'bun:test'
import {
  LPAREN,
  RPAREN,
  escHtml,
  isDigit,
  isWs,
  pairEnd,
  runEnd,
  scanWhile,
  skipWs
} from '../ui/scan/_.js'

test('scan positions are UTF-16 offsets and whitespace rules stay distinct', () => {
  const text = '𝛼 \t\n123px'
  expect(skipWs(text, 2)).toBe(4)
  expect(scanWhile(text, 2, isWs)).toBe(5)
  expect(scanWhile(text, 5, isDigit)).toBe(8)
  expect(runEnd('((x))', 0, LPAREN)).toBe(2)
  expect(escHtml('𝛼 < x & y > z')).toBe('𝛼 &lt; x &amp; y &gt; z')
})

test('pairs ignore escapes and stop only outside nested delimiters', () => {
  const src = String.raw`(a(b\)c)d) tail`
  expect(pairEnd(src, 1, LPAREN, RPAREN)).toBe(src.indexOf(' ') - 1)
  expect(pairEnd('(a(b)', 1, LPAREN, RPAREN)).toBe(-1)
  expect(pairEnd('(a(b) c)', 1, LPAREN, RPAREN, undefined, isWs)).toBe(5)
  expect(pairEnd('(a(b c))', 1, LPAREN, RPAREN, undefined, isWs)).toBe(-1)
})
