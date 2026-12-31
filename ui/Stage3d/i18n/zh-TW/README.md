# 三維畫布與靜態備援圖

預設直接啟動 WebGPU，不渲染占位圖，也不設逾時等待。僅在減弱動態效果、WebGPU 不可用、初始化或繪製失敗、以及裝置遺失時，由 JS 動態掛載 `<img class="StageFallback">`，首幀恢復後自動移除。

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`：透過 JS `import` 引入的靜態後備 SVG 地址。CSS 不再使用 `::before` 或 `--stage-image`。

- `poseMake()`：建立本例的動畫狀態。
- `render(device, canvas, pose)`：非同步回傳 `[draw, stop, drop]`。無法提交畫面時 `draw(force, rect)` 回傳 `false`；`drop()` 可在靜止期釋放暫時渲染附件。
- `animate(host, pose, frame, hide, connect)`：綁定驅動迴圈與輸入並回傳清理函式。`frame(force, rect, idle)` 回傳假值時本幀回傳 `SKIP`，靜止幀回傳 `STOP`；`hide?.()` 用於離開視埠、隱藏頁面或減弱動態效果時同步復位。
- `companion`：選用隨伴畫布（例如 [立體字標](../../../Word3d/i18n/zh/README.md)），接收 `(device, host, pose)` 並回傳 `[sync, release, reset, connect, rest]`（末兩項可省略）。隨伴畫布失敗時不影響主動畫繼續運行。
- 首次掛載若開啟減弱動態效果，元件不請求裝置，待恢復動態效果後再初始化。裝置不可用、初始化失敗、繪製異常或裝置遺失時保留靜態圖，不自動重試。
- 回傳冪等卸載函式 `unmount()`，非同步初始化途中卸載也不會再啟動迴圈。

## 依需載入場景

在首頁視圖中從 `Stage3d/lazy.js` 匯入 `lazyStage`。將繪製器、網格與著色器的匯入放進場景模組，預設匯出接收容器、回傳卸載函式的掛載函式。視圖預先引入靜態佈局樣式。

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

瀏覽器未提供 WebGPU 或使用者開啟減少動態效果時，僅顯示後備圖。恢復動態效果後開始載入場景。匯入失敗時保留後備圖，卸載後才完成的匯入不會啟動動畫。
