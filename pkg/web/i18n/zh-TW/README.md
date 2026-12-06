# @webc.site/web

瀏覽器原生 DOM 極簡操作原語庫，無虛擬 DOM 與執行時模板解析開銷。

所有介面在 [Lynx](https://lynxjs.org/) 建置模式下可被 [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) 自動映射至等價的 [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) 節點原語。

## 使用

示範來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js)：

```js
import { $add, $btn, $div, $on, $style, $toggle, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// 掛載帶點擊複製動作的狀態條並傳回卸載函式
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $btn('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $toggle(root, 'Done', true)
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    $rm(dom, root)
  }
}

export default mount
```

## 介面

### 節點建立

以下函式建立對應標籤元素，並在傳入非空 `cls` 時設定 `className`：

- `$new(tag, cls)`：依任意標籤名建立元素
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：建立常用語意節點
- `$btn(cls)`：建立 `type="button"` 原生按鈕節點（內建鍵盤 Enter/Space、焦點與無障礙支援）
- `$scroll(cls)`：建立捲動容器元素
- `$root()`：傳回 `document.body`

### 節點操作

- `$txt(el, text)`：設定 `textContent`，傳入 `null` 或 `undefined` 時置為空字串
- `$cls(el, cls)`：覆寫元素的 `className`
- `$toggle(el, cls, on)`：基於 `classList.toggle` 按需增删单个类名而不覆盖其他类名（返回布尔结果）
- `$attr(el, key, val)`：寫入屬性值；`val` 為 `true` 時寫入空屬性，`false`、`null` 或 `undefined` 時移除屬性
- `$style(el, style_obj)`：支援內聯樣式字串或直接合併樣式物件
- `$add(parent, ...child_li)`：將子節點批次追加至末尾
- `$ins(parent, child, ref)`：在 `ref` 節點前插入子節點（省略 `ref` 時追加至末尾）
- `$rm(parent, child)`：優先呼叫 `child.remove()` 冪等移除節點（不支援時降級 `parent.removeChild`）

### 事件監聽

- `$on(el, evt, fn, opt)`：綁定事件監聽並返回解綁函式；將 `tap` 自動映射為 `click`，且對 `scroll`/`wheel`/`touchstart`/`touchmove` 預設啟用 `{ passive: true }`
- `$esc(fn)`：在 `document.body` 監聽 `keyup` 的 `Escape` 按鍵；若目前焦點在 `INPUT` 或 `TEXTAREA` 內先執行失焦，否則觸發 `fn()`，並傳回解綁函式

### css 與 cssLoad

從 `@webc.site/web/css.js` 匯入，供獨立打包與線上 URL 匯入元件自動掛載去重樣式：

- `css(txt, root = document)`：依文字內容對 `root` 去重，優先透過 `CSSStyleSheet` 與 `adoptedStyleSheets` 注入，不支援時降級寫入 `<style>` 節點
- `cssLoad(url, doc = document)`：依正規化 URL 去重，向 `document.head` 追加 `<link rel="stylesheet">`

### clipWrite

從 `@webc.site/web/clip.js` 匯入，呼叫瀏覽器 `navigator.clipboard.writeText(text)` 寫入文字。

### scrollBind

從 `@webc.site/web/scroll.js` 匯入：

- `scrollBind(root, view, inner, bar, si, is_h = false)`：在 `view` 與 `inner` 上綁定懸停拖曳虛擬捲動條 `bar` / 滑塊 `si`，透過 `ResizeObserver` 與微任務自動同步尺寸，傳回 `[sync, unmount]` 控制元組。
