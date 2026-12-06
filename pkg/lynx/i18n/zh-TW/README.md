# @webc.site/lynx

無 React 的 [Lynx](https://lynxjs.org/) 底層 Element PAPI 封裝與雙執行緒多語言橋接庫。

提供與 [@webc.site/web](https://www.npmjs.com/package/@webc.site/web) 簽名一致的節點原語，使同一份元件程式碼無需框架執行層即可直接編譯為 `main.lynx.bundle`。

## 使用

示範來自 [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)：

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// 將跨端計數器視圖掛載到 Lynx 頁面根節點
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

主執行緒與背景執行緒啟動時可分別接入 `mtsI18nBind`、`btsI18nBind` 與 `eventDispatch` 完成渲染與按需拉取：

```js
globalThis.__webcEvent = eventDispatch
```

## 介面

### 節點與事件原語

預設入口匯出與 Web 端簽名一致的原語集合：

- 節點創建：`$new`、`$div`、`$b`、`$btn`、`$span`、`$a`（映射至 `__CreateView` / `__CreateText` / `__CreateElement`）、`$img`（`__CreateImage`）、`$scroll`（`__CreateScrollView`）與 `$root()`
- 節點更新：`$txt(el, text)`（內部按 `WeakMap` 維護 `__CreateText` 與 `__CreateRawText` 並合入微任務刷新）、`$cls`、`$toggle(el, cls, on)`（基於 `WeakMap<Set>` 增量增刪類名並同步 `__SetClasses`，返回布林結果）、`$attr`、`$style`、`$add`、`$ins`、`$rm`
- 事件機制：`$on(el, evt, fn)` 基於令牌與回調集合多工複用 `__AddEvent`（將 `click` 映射為 `tap`）；`eventDispatch(token, evt_data)` 由全域入口轉發以觸發已註冊回調
- 佔位相容：`$esc()` 回傳空操作解綁函數，便於業務端無條件呼叫

### 頁面生命週期與刷新

從 `@webc.site/lynx/page.js` 匯入：

- `pageInit(page)`：記錄頁面根節點 `PAGE` 及 `__GetElementUniqueID` 識別碼
- `renderFlagSet(flag)`：標記是否處於首幀同步渲染階段，期間不額外排隊微任務刷新
- `flushSchedule()` / `flushNow()`：以微任務合併多次 DOM 原語變更，統一呼叫 `__FlushElementTree`

### 雙執行緒語言包橋接

從 `@webc.site/lynx/bridge.js` 匯入（常數名 `MSG_I18N_LOAD`、`MSG_I18N_DATA` 定義於 `const.js`）：

- `mtsI18nBind(onMessage, i18nApply)`：在主線程監聽 `webc:i18n:data`，收到語言包後寫入執行時快取並觸發頁面重新載入
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：在後台執行緒監聽 `webc:i18n:load`，根據 `lang_map` 請求對應語言的精簡 JSON 套件並回傳至主執行緒

### clipWrite

從 `@webc.site/lynx/clip.js` 匯入，透過 `globalThis.NativeModules?.bridge?.send('clipboard:write', text)` 向主機寫入剪貼簿內容。

### scrollBind

從 `@webc.site/lynx/scroll.js` 匯入：

- `scrollBind(root, view, _inner, bar, si, is_h = false)`：設定 `scroll-view` 的滾動方向並隱藏系統滾動條，監聽 `scroll` 與 `contentsizechanged` 事件以同步滑桿位置與透明度，回傳 `[sync, unmount]`。
