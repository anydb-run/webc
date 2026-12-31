# 全局命令面板搜索组件

圆形毛玻璃搜索按钮配合弹出式筛选面板，支持 `/` 与 `Cmd+K` 快捷键、语言切换时自动无刷新更新搜索数据源、键盘上下选择及移动端软键盘自适应布局。

## 接入要点

打开面板时不预选结果。按向下键从首项开始，按向上键从末项开始。输入关键词后默认选中首个匹配项，按回车打开。

组件并行加载列表模块和数据，等待时显示 `Load`，失败后可重试。换源时保留输入并取消旧请求。模块已就绪且数据同步返回时，直接更新结果。选择结果时 `onPick(item)` 收到完整条目，由应用决定如何导航。只想打开一次面板时调用 `searchOpen`，保存它返回的关闭函数。

## 全文搜索

使用 `Search/fullBox.js` 按文章搜索标题、路径和正文。输入内容忽略大小写。浏览器只对普通查询词分词，保留代码、路径和标点。浏览器不支持分词时按空白分隔。

- 搜索 `对象 存储` 时，先显示连续匹配，再显示同一行包含全部词的结果，最后显示只包含部分词的结果。同一档中优先显示命中的文章标题和章节标题。
- 搜索 `"对象存储"` 时必须包含完整短语。支持中文双引号，短语里的空格和标点按原样匹配。
- 搜索 `对象 -S3` 时跳过含有 `S3` 的行。也可以用 `-"临时 文件"` 排除短语。至少需要一个正向搜索词。

全文搜索使用 [Box](https://webc.site/zh/ui/Box) 的窄屏全屏入口，软键盘弹出时搜索框保持可见。

每篇文章默认显示三行，同一行命中多次只计一次。展开时每次增加最多二十行。点击标题打开文章，点击匹配行定位正文。上下键选择，左右键展开或收起，回车确认。使用从右到左的语言时，左右键方向随之切换。

用 `sideLoad(lang, SIDE_SEARCH, signal)` 读取清单，返回 `[local_li, pending_li]`。两批数据各包含不同的文章。

- `local_li` 每项为 `[out, title, html, path]`，正文已在本地。组件读完这一批后，按相关性一次显示命中的文章。
- `pending_li` 每项为 `[out, title, load, path]`。本地结果就绪后才调用 `load(signal)` 读取页面 JSON 中的正文 HTML，最多同时读取三篇。每篇的标题和匹配行一起追加到列表末尾。先完成的先显示，后续文章不会插队。
- `out` 是站内路径，`title` 是文章标题，`path` 是可选的目录层级名称。开发模式下，清单第三项是数据失效信号，热更新时会重新加载清单并保留输入。

例如缓存命中甲、乙，网络先返回丙、再返回丁，显示顺序就保持为甲、乙、丙、丁。换词时，已读到内存的文章一起重新排序。仅改变大小写或首尾空白会保留展开状态。

`onPick(row, query)` 接收命中项和去掉首尾空白的原始输入。点击标题时只返回 `row.out` 和 `row.title`。点击正文时还会返回章节锚点 `slug`、章节标题 `heading` 和从零开始的非空行号 `index`。导航完成后，确认仍在目标页面，再调用 `highlightSet(article, query, undefined, row.index)` 定位。

站点在 `SearchFull` 的最后一个参数中提供 `rulesOf(lang)`，决定各语言的提示标题、示例、说明和排列顺序。每项依次为实际查询、规则名称、简短说明。点击整行会填入示例并搜索。省略这个函数时不显示示例。下面假设 `dict` 是站点的多语言词典。

```js
const loadManifest = (lang, signal) => sideLoad(lang, SIDE_SEARCH, signal)

SearchFull(trigger, overlay, loadManifest, onPick, {
  langReady,
  badgeOf: (out, path) => path,
  rulesOf: (lang) => {
    const t = dict[lang]
    return [
      t.usage,
      [
        [t.example, t.auto, t.auto_hint],
        ['"' + t.phrase + '"', t.exact, t.exact_hint],
        [t.example + ' -' + t.excluded, t.exclude, t.exclude_hint]
      ]
    ]
  }
})
```

`siteBoot` 返回 `[go, sideLoad, langSwitch, curState, langReady]`。`curState()` 的首项是当前路由，包含章节锚点。离线站点也使用这个路由。站点文案异步加载时，传入 `langReady(lang)`，组件等词典就绪后再读取文案。

`badgeOf(out, path)` 返回标题前的分类。`summaryLabel(articles, lines)` 返回统计文案，`actionLabel(remaining)` 返回展开文案，剩余行数为零时返回收起文案。

结果列表和摘要高亮共用查询解析结果。进度条斜纹表示正在等待，填色表示已处理的比例。开启减少动态效果时只更新填色。关闭面板或切换语言会取消当前搜索，正在使用同一份数据的页面导航可以继续。

生产站点按语言在 `webc-page:<语言>` 的 `page` 表中缓存页面 JSON。导航与搜索共用内容地址，已缓存的页面无需再下载。重新发布时，变更的页面使用新地址，搜索读取清单时清理失效记录。浏览器禁用本地数据库时直接请求页面。开发模式使用随热更新清空的内存缓存，离线包读取内置页面。

单篇页面加载失败时，仍可通过标题或路径找到该文章。搜索模块或站点词典加载失败时关闭弹窗。站点通过消息提示报告网络错误，组件不自行重试。

## 使用示例

```js
const [init, unmount] = Search(
  nav_right,
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)
init(fetchCatalog)
```

如果数据来自组件词典，可直接在词典回调内初始化。语言变化时重新调用 `init`，已打开的面板会用新列表刷新结果，保留搜索词。

```js
const un_i18n = $i18n((copy_title, copy_brief) => {
  init(() => [[copy_title, copy_brief, '/Copy']])
})
```

关闭页面时先调用 `un_i18n()` 解除外部订阅，再调用 `unmount()` 关闭面板并释放快捷键。

## 参数与导出

- 调用 `Search(dom, pop_dom, onPick?)` 挂载搜索按钮和快捷键，返回 `[init, unmount]`。用 `init(sourceGet)` 设置或更换加载函数。
- 命名导出 `searchOpen(pop_dom, sourceGet, onPick, onClose, onPushSub)` 会直接弹出搜索面板并返回关闭函数。
- `sourceGet(lang, signal)` 接收语言代码和可选用的取消信号，返回条目数组或解析为该数组的 Promise。每项为 `[name, brief, href?]`，分别是名称、简介和可选链接。无结果时返回 `[]`。切换语言、更换数据源或关闭面板时会中止旧信号，迟到的结果不会覆盖新列表。
- `onPick(item)` 接收选中的完整条目，无需返回值。组件调用后立即关闭面板。
