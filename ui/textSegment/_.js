// Retain one segmenter per granularity, never the input text or its iterator.
const make = (granularity) => {
  let locale, current
  return (text, lang) => {
    const Segmenter = globalThis.Intl?.Segmenter
    if (!Segmenter) return
    if (!current || locale !== lang) {
      try {
        current = new Segmenter(lang || undefined, { granularity })
      } catch (err) {
        if (!(err instanceof RangeError)) throw err
        current = new Segmenter(undefined, { granularity })
      }
      locale = lang
    }
    return current.segment(text)
  }
}

export const word = /*#__PURE__*/ make('word'),
  grapheme = /*#__PURE__*/ make('grapheme')
