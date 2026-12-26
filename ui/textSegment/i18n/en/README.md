# Segment Text by Words and Graphemes

Typography and character-by-character animation share the same segmentation rules, preserving whitespace, punctuation, and position in the source text. Connected scripts are best displayed word by word, while composed diacritics and emoji are best displayed grapheme by grapheme.

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

Both functions accept the source text and an optional language tag, and return an iterable of segments. Each segment's `segment` is a slice of the source text, and `index` is the starting offset. Use `index + segment.length` to get the end offset, which can be passed directly to a text node's `Range`. When segmenting by word, you can also read `isWordLike` to check whether the segment is word-like.

An empty string yields zero segments. If the language tag is empty or invalid, the runtime's default language is used. If the environment lacks `Intl.Segmenter`, the functions return `undefined`, and the caller decides the fallback behavior. For example, font-size fitting may break lines by code point, and word-by-word animation may split on whitespace to avoid breaking apart connected scripts.

Each granularity reuses only the most recent segmenter for a given language. Switching language does not alter results that have already been returned. The component does not retain the source text, so no cleanup is needed.
