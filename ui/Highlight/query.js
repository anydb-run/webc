import { word } from '../textSegment/_.js'

export const PHRASE = 0,
  SAME_LINE = 1,
  PARTIAL = 2,
  MISS = 3

const NO_MATCH = [MISS],
  // Only split natural language. Paths, identifiers and punctuation stay literal.
  termsAdd = (terms, text, lang) => {
    const parts = word(text, lang)
    if (!parts) return terms.add(text)
    const part_li = []
    for (const { segment, isWordLike } of parts) {
      if (!isWordLike) return terms.add(text)
      part_li.push(segment)
    }
    for (const part of part_li) terms.add(part)
  },
  quoteEnd = (ch) => (ch === '"' ? '"' : ch === '“' ? '”' : '')

// A leading minus belongs to the next literal. An open quote runs to the caret.
export const queryParse = (query, lang, previous) => {
    const text = query.trim().toLowerCase()
    if (previous?.text === text && previous.lang === lang) return previous
    const terms = new Set(),
      required = new Set(),
      excluded = new Set(),
      part_li = []
    let i = 0,
      syntax = false
    while (i < text.length) {
      if (!text[i].trim()) {
        ++i
        continue
      }
      const omit =
        text[i] === '-' && i + 1 < text.length && text[i + 1].trim() !== ''
      if (omit) ++i
      const close = quoteEnd(text[i])
      if (close) ++i
      const start = i
      if (close) {
        while (i < text.length && text[i] !== close) ++i
      } else {
        while (i < text.length && text[i].trim() && !quoteEnd(text[i])) ++i
      }
      const value = text.slice(start, i)
      if (close && i < text.length) ++i
      if (close || omit) syntax = true
      if (!value) continue
      if (omit) {
        excluded.add(value)
        continue
      }
      part_li.push(value)
      if (close) {
        required.add(value)
        terms.add(value)
      } else termsAdd(terms, value, lang)
    }
    return {
      text,
      lang,
      phrase: syntax ? part_li.join(' ') : text,
      term_li: [...terms],
      required,
      exclude_li: [...excluded]
    }
  },
  // Each candidate is one logical line, never a whole article.
  lineMatch = (lower, { phrase, term_li, required, exclude_li }) => {
    if (!phrase) return NO_MATCH
    for (const term of exclude_li) if (lower.includes(term)) return NO_MATCH
    const pos = lower.indexOf(phrase)
    if (pos >= 0) return [PHRASE, pos, phrase.length]
    if (term_li.length === 1 && term_li[0] === phrase) return NO_MATCH
    let first = lower.length,
      length = 0,
      count = 0
    for (const term of term_li) {
      const at = lower.indexOf(term)
      if (at < 0) {
        if (required.has(term)) return NO_MATCH
        continue
      }
      ++count
      if (at < first) {
        first = at
        length = term.length
      }
    }
    if (!count) return NO_MATCH
    return [
      count === term_li.length && count > 1 ? SAME_LINE : PARTIAL,
      first,
      length
    ]
  }
