# scan Character scanning and escaping

Pure JS utilities shared by the Markdown and math formula parsers. Import on demand without loading parsers, styles, or fonts.

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

Indices are based on UTF-16 code units in JavaScript strings and can be passed directly to `slice`.

- `scanWhile(src, i, match)` starts at `i` and returns the position of the first character that does not satisfy `match(characterCode)`, or the string length if the end is reached.
- `skipWs(src, i)` skips spaces and tabs. `runEnd(src, i, cc)` starts at an already matched character and returns the end position of the run of identical characters.
- `pairEnd(src, start, left, right, skip, stop)` starts one position after the opening bracket and returns the position of the matching closing bracket. It supports nesting and backslash escapes, and returns `-1` if the closing bracket is missing. The optional `skip(src, i, cc)` returns the last index to skip; `stop(cc)` allows early termination at the outermost level, but if triggered at a nested level, `pairEnd` returns `-1`.
- `escHtml(text)` escapes special characters in HTML text.
