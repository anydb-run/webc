import { expect, test } from 'bun:test'
import {
  LPAREN,
  RPAREN,
  asciiEq,
  asciiLower,
  asciiWord,
  escHtml,
  isDigit,
  isWs,
  nextLine,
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

test('ascii helpers and nextLine match case-insensitively without regex', () => {
  expect(asciiLower(65)).toBe(97)
  expect(asciiLower(97)).toBe(97)
  expect(asciiEq('FlowChart TD', 0, 'flowchart')).toBe(true)
  expect(asciiEq('FlowChart', 0, 'graph')).toBe(false)
  expect(asciiWord('Graph LR', 0, 'graph')).toBe(5)
  expect(asciiWord('grapher', 0, 'graph')).toBe(-1)
  expect(asciiWord('END', 0, 'end')).toBe(3)
  expect(nextLine('a\r\nb\nc\rd', 0)).toEqual([1, 3])
  expect(nextLine('a\r\nb\nc\rd', 3)).toEqual([4, 5])
  expect(nextLine('a\r\nb\nc\rd', 5)).toEqual([6, 7])
  expect(nextLine('a\r\nb\nc\rd', 7)).toEqual([8, 8])
})

test('pairs ignore escapes and stop only outside nested delimiters', () => {
  const src = String.raw`(a(b\)c)d) tail`
  expect(pairEnd(src, 1, LPAREN, RPAREN)).toBe(src.indexOf(' ') - 1)
  expect(pairEnd('(a(b)', 1, LPAREN, RPAREN)).toBe(-1)
  expect(pairEnd('(a(b) c)', 1, LPAREN, RPAREN, undefined, isWs)).toBe(5)
  expect(pairEnd('(a(b c))', 1, LPAREN, RPAREN, undefined, isWs)).toBe(-1)
})
