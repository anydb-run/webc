# 文本高亮

用浏览器原生高亮选区标出匹配内容。原有的代码配色和事件绑定会保留，页面中不会插入额外标签。

## 接口

- `highlightSupported()` 判断浏览器是否支持原生高亮。
- `highlightSet(root, query, name = 'search-hit', selected = -1)` 使用全文搜索的分词、引号和排除规则，忽略大小写，返回高亮数量。浏览器不支持时返回 `0`。
- `highlightPreview(labels, pattern, name)` 标出摘要中可见的查询词。`labels` 是只含文本的元素集合，`pattern` 来自 `queryParse(query, lang)`。摘要已按原文筛选，即使必选短语在截断位置之外，仍会标出其他命中词。
- `highlightClear(name = 'search-hit')` 清除指定名称的选区。

查询可以跨越段落内的链接、强调和行内代码，不能跨越段落。搜索面板和正文使用不同的选区名称，关闭面板会保留正文高亮。

指定 `selected` 时，把对应行的匹配位置滚动到视口上方三分之一处，并用独立颜色标出。搜索与正文高亮使用相同的分行规则。行号从零开始，跳过空行、隐藏内容、复制提示和转为图表的 Mermaid 源码。根节点应为搜索时对应的正文容器。
