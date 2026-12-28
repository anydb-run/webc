# 輕量 WebGPU 執行時原語

面向 WebC 3D 資產的輕量 WebGPU 運行時原語。純 JS 模組，無樣式無演示，支援按檔案直接匯入與搖樹優化。目錄按職責分為三層：根層核心運行時、`geo/` 幾何與路徑、`draft/` 製圖、色板與著色器片段。

## 核心運行時（根層）

- `_.js`：匯出 `mount(host, init)`（管理適配器、裝置、裝置遺失、非同步保活、`onLeave` 安全網與冪等卸載）與 `observe(host, onState)`（統一監聽視口可見性、頁面隱藏、縮放與減弱動態效果）
- `scope.js`：匯出進後先出的資源作用域工廠，傳回 `[own, slot, dispose, guard]`，統一處理非同步初始化失敗回滾、可變單資源槽位替換釋放與卸載後新資源立即銷毀
- `loop.js`：匯出驅動迴圈與 `READY`、`SKIP`、`STOP`、`NEXT` 常數，統一管理 `requestAnimationFrame`、休眠計時器喚醒、減弱動態效果暫停（可透過 `pause_reduced` 明確關閉）與就緒狀態切換
- `point.js`：匯出 `pointHost`、`pointDoc`、`ndcOf` 與 `pointNdc`，基於 `dom/point.js` 重用全域指標事件，每幀合併為單次版面讀取並統一處理失焦、離開與視口變化重設
- `gpu.js`：匯出 `SAMPLES`、`DEPTH`、`INDEX_FORMAT`、`STRIDE`、`OVER`、`bufferMake`（傳位元數時僅分配，傳資料時同時上傳）、`frameMake`（共用綁定 0 的 uniform 與單次提交）、`attachMake`、`textureMake`（上傳失敗自動銷毀材質）、`canvasRelease`（歸零暫用二維畫布以促使 WebKit 及時回收）、`pixelScale`、`dirtySync`、`canvasSize` 與 `contextInit`
- `pipeline.js`：匯出 `ADDITIVE`、`solidPipeline`（多重採樣深度管線）、`flatPipeline`（無緩衝單採樣平面管線）與 `quadPipeline`（單採樣粒子/全螢幕三角帶管線，不透明輸出傳 false 關閉混合）
- `solid.js`：封裝單索引網格（合併為單個 `GPUBuffer`）與單 uniform 塊的多重採樣渲染通道，內部透過 `scope.js` 保證初始化回滾與冪等釋放，傳回 `[draw, stop, drop]`
- `target.js`：純二維畫布用 `flatTarget`，不分配深度附件。三維畫布管理可重用的顏色與深度附件，單採樣時直接寫入畫布，僅分配深度附件，進入平面階段或尺寸變化時自動釋放重建，分配失敗時自動回滾已建附件
- 節點離屏與頁面卸載組合監聽 `onDetach`、`onLeave` 見 [dom](../../../dom/i18n/zh/README.md) 的 `detach.js`

## 幾何與路徑（`geo/`）

- `geo/strip.js`：透過退化三角形拼接三角帶，規避 Safari 遇到 `0xffff` 重啟索引捨棄整次繪製的問題
- `geo/svgPath.js`：匯出 `strokePath`、`tracePath`、`contourSpans` 與 `extrudeRibs`，供三維線框疊加層重用輪廓描邊與擠壓連線
- `geo/pen.js`：匯出 16×16 十六進位筆順路徑投影與相鄰筆畫重疊區間計算 `writingSpan(from, to)`

## 製圖與著色器片段（`draft/`）

- `draft/_.js`：統一匯出共享製圖時長 `DRAFT_DURATION`、`SPACER_RATIO`、`ASSEMBLY_TILT`、`ASSEMBLY_YAW`、`obliqueOffset`、`draftTrack`、共享擠出曲線（`EXTRUDE_START`、`EXTRUDE_END`、`EXTRUSION`）、液面漣紋（`MENISCUS`）、亞像素斜線（`HATCH`）、薄夾層著色（`SPACER`）、描邊（`PEN`）、分析線段（`SEGMENT`）、十字座標軸（`AXES`）、工程網格（`GRID`）、液面填充（`LIQUID_FILL`）、接觸暗影（`CONTACT_SHADOW`）與貼合窄收邊（`SEAM_FADE`）
- `draft/stack.js`：匯出純計算疊壓函數 `stackPress`，按自上而下順序計算 `[lower, upper, cap, impact]` 淨間距與阻尼接觸衝擊，供三維徽標與文字壓合重用
- `draft/letter.js`：統一字標與立體文字的參數偏移（`YAW` 至 `PALETTE`）、`paramsMake()`、`wordTheme()` 與 `themeApply()`，以及波浪、聚焦與錯峰常數
- `draft/enamel.js`：匯出共用字面著色、剖面線與抬升 WGSL 片段，供 [立體字標](../../../Word3d/i18n/zh/README.md) 與 [立體文字](../../../Text3d/i18n/zh/README.md) 重用
- `draft/wgsl.js`：匯出共用著色器片段 `ROTATE` 與 `BAND`
- 動畫進度、弧度常數與跟隨函數見 [ease](../../../ease/i18n/zh/README.md)，從 `../ease/_.js` 按需匯入
