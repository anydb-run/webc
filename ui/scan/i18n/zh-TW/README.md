# scan 字元掃描與轉義

Markdown 與數學公式解析器共用的純 JS 工具。可按需導入，不載入解析器、樣式或字體。

```js
import { isDigit, scanWhile, pairEnd, LPAREN, RPAREN } from '@webc.site/ui/scan.js'

scanWhile('123px', 0, isDigit) // 3
pairEnd('(a(b)c)', 1, LPAREN, RPAREN) // 6
```

下標以 JavaScript 字串的 UTF-16 碼元計算，可直接傳給 `slice`。

- `scanWhile(src, i, match)` 從 `i` 開始，回傳第一個不滿足 `match(字元碼)` 的位置；掃描到結尾時回傳字串長度。
- `skipWs(src, i)` 跳過空格與跳鍵。`runEnd(src, i, cc)` 從已匹配的字元開始，回傳連續相同字元的結束位置。
- `pairEnd(src, start, left, right, skip, stop)` 從左括號後一位開始，回傳配對右括號的位置。支援巢狀與反斜槓轉義；缺少右括號時回傳 `-1`。可選的 `skip(src, i, cc)` 回傳要跳過的最後一個下標；`stop(cc)` 在最外層允許提前結束，在巢狀中觸發則回傳 `-1`。
- `escHtml(text)` 轉義 HTML 文本中的特殊字元。
