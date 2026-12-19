# 流光點選驗證碼

請依照上方提示的順序，在流動的星雲中依序點擊三個圖形。點擊已標記的數字可撤銷該次及後續點擊，點擊重新整理按鈕可更換題目。

執行 `webc add Captcha` 安裝元件，透過回呼提供題目與校驗結果。使用 [hix](https://crates.io/crates/hix) 後端時，直接執行 `webc add Captcha.hix`，詳見[驗證碼接入](https://webc.site/zh/ui/Captcha.hix)。

## 預設接入

使用 [api](https://webc.site/zh/ui/api) 初始化全站請求後，`Captcha.hix/default.js` 會自動取題、開啟 [Box](https://webc.site/zh/ui/Box) 並以答案重試原請求。頁面無需再建立彈窗或註冊提交函數。

## 獨立接入

取題與提交皆為必要操作，每次驗證獨立初始化。

```js
import { init } from './ui/Captcha/_.js'

const [mount, open] = init(load, submit),
  passed = await open()
```

## 取題與校驗的回傳值

兩個回呼皆可直接回傳陣列，或非同步回傳相同的陣列。常數自 `./ui/Captcha/_.js` 匯入。

- `load(signal)` 回傳一道題 `[seed, round_li, width, height]`。`seed` 為提交時原樣傳回的題目識別碼，寬高使用原圖像素。
- `round_li` 中每輪為 `[kind, hint_li, image]`。點選題的 `kind` 為 `KIND_ICON`（編號 1）。`hint_li` 依點擊順序排列 SVG Blob，點擊次數為 `hint_li.length`。`image` 為動畫 WebP Blob。
- `submit(seed, click_li, signal)` 接收依輪次合併的原圖座標 `[[x, y], ...]`。通過時回傳 `[PASS]`。答錯時回傳 `[RETRY]`，元件會重新呼叫 `load`；回傳 `[RETRY, next]` 時則直接顯示下一題。`next` 與 `load` 的回傳格式相同。
- 請求異常時拋出錯誤，仍掛載中的元件會倒數 3 秒後再取題。兩個回呼皆接收 `AbortSignal`，卸載時中止當前請求。

## 掛載與彈窗

- `mount(dom, onDone?, challenge?)` 回傳卸載函數。通過後呼叫 `onDone()`。
- `open(signal?, challenge?, dom?)` 開啟已綁定的彈窗，通過後回傳 `true`，關閉或中止後回傳 `false`。可傳入既有題目與指定的彈窗容器。
- 內嵌時使用 `const unmount = mount(dom, onDone)`，離開頁面時呼叫 `unmount()`。
- 若僅需內嵌，也可使用預設匯出 `Captcha(dom, load, submit, onDone?, challenge?)`，同樣依位置傳入取題與提交函數。
- 傳入已解碼的 `challenge` 可跳過首次取題。

## 本機示範

示範從站點的 `/captcha/` 目錄載入靜態檔案，在 Web Worker 中執行與伺服器端共用的 Rust 程式碼。版面配置、粒子繪製、動畫 WebP 編碼與點選校驗皆在瀏覽器內完成，無需接入業務介面。

內嵌與彈窗各自持有當前題目。重新整理會替換舊題，答錯或過期會產生新題。關閉彈窗或卸載元件會終止對應的 Worker。

更新示範時，於 `captcha_verify` 目錄中執行 `./wasm.sh` 與 `bun tests/wasm.js`，並將 `npm/` 中的 `captcha_verify.js` 與 `captcha_verify_bg.wasm` 一併複製到本站的 `public/captcha/`。

正式接入時由伺服器端產生題目與驗證答案，瀏覽器直接播放收到的動畫。元件僅依據題圖區域換算原圖座標，縮放或換行時不會將提示列計入點擊位置。
