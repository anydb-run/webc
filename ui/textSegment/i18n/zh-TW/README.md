# 按詞和字素切分文本

排版和逐字動畫共用分段規則，保留原文中的空白、標點與位置。連寫文字適合按詞顯示，組合音標和表情適合按字素顯示。

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

兩個函數均接收原文和可選語言標籤，返回可迭代（iterable）的分段結果。每段的 `segment` 是原文片段，`index` 是起始位置。用 `index + segment.length` 得到結束位置，可直接傳給文本節點的 `Range`。按詞切分時還可讀取 `isWordLike` 判斷是否為詞。

空字串產生零段。語言標籤為空或無效時，使用執行環境的預設語言。環境缺少 `Intl.Segmenter` 時返回 `undefined`，由調用方決定後備行為。例如字號適配按碼點斷行，逐詞動畫按空白切分，避免拆開連寫文字。

每種粒度只複用最近一種語言的分詞器。切換語言不會改變已返回的結果。元件不保存原文，無需清理。
