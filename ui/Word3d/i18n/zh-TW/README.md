# 與圖標同步的立體字標

與主圖標共用 WebGPU 設備、指針輸入和幀循環。字標與簡介同步逐筆描線，先在二維底稿上鋪斜線；底稿留在原位，中層墊片與更高的上層立體框架以空心骨架抬起，隨後錯峰緩慢注液。實體落回原位時底稿淡出。懸停或輕點任一行，兩行相同位置一起起伏，圖標隨之偏轉。

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

在父容器上只設置 `--hero-aspect`（視框寬高比）。字標 SVG 源碼透過 `?raw` 在 JS 中匯入，配色與線寬透過 `theme` 參數傳入，不再使用 `--hero-word`。標題與簡介排版見 [Hero](../../../Hero/i18n/zh/README.md)。

- SVG 字形要求：全部字母從左到右並入同一條路徑，字腔緊跟外輪廓，僅用絕對座標 `M/L/H/V/Q/Z` 並閉合，水平範圍互不重疊。使用 0%、55%、100% 三色縱向漸層；第一次 `<use>` 用 `y` 指定擠壓厚度與側壁色，第二次繪製字面，顏色均用六位十六進位。
- 同步函數 `track(out, pose)`：寫入 [字標參數](../../../wgpu/draft/letter.js) 定義的偏移量，回傳 [立體簡介](../../../Text3d/i18n/zh/README.md) 進度（0 到 1）。
- [成形進度](../../js/form.js) 預設呼叫 `form(out, t)`，其中 `t` 是從 0 到 1 的總進度。需要跟隨圖示組裝或拆卸時呼叫 [組裝函數](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` 與 `assembly(out, time, paper, face, written = 1)`。`assembly` 回傳 `FORM`，直接傳給簡介即可同步書寫，`written` 指定寫完時刻。
- `HATCH` 控制底稿斜線進度，`GAP` 與 `SPACER` 控制中層墊片間距與注液，`FRAME` 控制無斜線上層空心骨架厚度，`FILL` 控制主液面，`LAYER` 控制字面與底稿的距離。[投影參數](../../js/projection.js) 中的 `CLEARANCE` 只增加主標題的懸浮高度，單位為字高。
- `SWEEP` 控制折面傳播。`PULL`、`DUST` 與 `CLOCK` 控制靠近圖示一側的受力與顆粒，靜止時歸零。
- 字標與立體簡介支援並行初始化，參數穩定後停止提交；關閉動態效果、離開視口或設備遺失時恢復隱藏字形與完整簡介。
