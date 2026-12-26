# 按词和字素切分文本

排版和逐字动画共用分段规则，保留原文中的空白、标点与位置。连写文字适合按词显示，组合音标和表情适合按字素显示。

```js
import { word, grapheme } from '../textSegment/_.js'

const parts = word(text, lang)
const glyphs = grapheme(text, lang)
```

两个函数均接收原文和可选语言标签，返回可迭代的分段结果。每段的 `segment` 是原文片段，`index` 是起始位置。用 `index + segment.length` 得到结束位置，可直接传给文本节点的 `Range`。按词切分时还可读取 `isWordLike` 判断是否为词。

空字符串产生零段。语言标签为空或无效时，使用运行环境的默认语言。环境缺少 `Intl.Segmenter` 时返回 `undefined`，由调用方决定后备行为。例如字号适配按码点断行，逐词动画按空白切分，避免拆开连写文字。

每种粒度只复用最近一种语言的分词器。切换语言不会改变已返回的结果。组件不保存原文，无需清理。
