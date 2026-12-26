# 官網首頁三維標誌

支援平面輪廓描邊、斜線剖面、陶瓷夾層液態注色、三維線框拉伸、主面液態注色，以及其後的斜切飛入、回彈懸停與點擊重播的三維標誌。透過 [Stage3d](../../../Stage3d/i18n/zh/README.md) 切換靜態圖與畫布，基於 [wgpu](../../../wgpu/i18n/zh/README.md) 驅動 WebGPU 渲染，裝置不可用或開啟減弱動態效果時顯示內建 SVG。

容器需同時聲明 `Stage3d` 與 `Logo3d` 且畫布作為首個子元素，透過樣式指定容器寬度。後備 SVG 透過 JS `import` 傳入 [Stage3d](../../../Stage3d/i18n/zh/README.md)，僅在減弱動態效果、WebGPU 不可用或出錯時掛載。

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// 可選：同步驅動立體字標
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`：`host` 為帶畫布的容器，`companion` 為可選隨附元件（例如 [立體字標](../../../Word3d/i18n/zh/README.md)）。
- 同步傳入字標時，主標題和簡介同時起筆，空心基準線隨書寫延長。底稿在原位鋪斜線，隨後抬起較矮中層墊片與更高的無斜線空心上層骨架，再錯峰注液並落回底稿。點擊圖標重播。文字總時長在 [動畫時間表](../../js/timing.js) 的 `TITLE_DRAW` 調整，不改變圖標飛入速度。
- 傳回冪等卸載函數 `unmount()`，呼叫後停止循環、解綁指標並釋放 GPU 資源。
