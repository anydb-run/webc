# scan 字符扫描与转义

Markdown 和数学公式解析器共用的纯 JS 工具。按需导入，不加载解析器、样式或字体。

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

下标按 JavaScript 字符串的 UTF-16 码元计算，可直接传给 `slice`。

- `scanWhile(src, i, match)` 从 `i` 开始，返回首个不满足 `match(字符码)` 的位置，扫到末尾时返回字符串长度。
- `skipWs(src, i)` 跳过空格和制表符。`runEnd(src, i, cc)` 从已匹配的字符开始，返回连续相同字符的结束位置。
- `pairEnd(src, start, left, right, skip, stop)` 从左括号后一位开始，返回配对右括号的位置。支持嵌套和反斜杠转义，缺少右括号时返回 `-1`。可选的 `skip(src, i, cc)` 返回要跳过的最后一个下标，`stop(cc)` 在最外层允许提前结束，在嵌套中触发则返回 `-1`。
- `escHtml(text)` 转义 HTML 文本中的特殊字符。
