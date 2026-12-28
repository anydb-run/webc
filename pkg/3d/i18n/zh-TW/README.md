# @webc.site/3d

針對 WebC 3D 資產的 WGSL 壓縮器、Rspack 載入器與 WebGPU 驗證基準命令列工具。零執行時依賴，瀏覽器無需解碼。

元件預覽與網站建置共用著色器壓縮邏輯。預覽入口在記憶體中產生，不會寫入臨時腳本。腳本透過預設匯出 `import pack from '@webc.site/3d'` 使用壓縮器。

## 安裝與自動壓縮

作為可選開發依賴安裝：

```sh
bun i -D @webc.site/3d
```

專案安裝了 `@webc.site/3d` 後，`@webc.site/rsbuild` 在生產建置時會自動使用 `@webc.site/3d/loader.js` 壓縮所有 `*.wgsl.js` 檔案；未安裝該套件的站點完全不受影響。

## 命令列

- `webc-3d mesh <資產目錄...>`：檢查生成的索引、分段邊界與 Safari 相容性，無需開啟瀏覽器
- `webc-3d pack <shader.wgsl.js> [-o <out>]`：壓縮著色器並輸出 raw / gzip / Brotli 體積與壓縮比
- `webc-3d check <shader.wgsl.js...>`：使用 `--browser chrome|webkit|safari|both|all` 選擇瀏覽器（預設 `chrome`，`both` 為無頭 `chrome` 與離屏 `webkit`），同時編譯展開態與壓縮態，存在錯誤或警告時以非零狀態退出
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`：讀取資產目錄內的 `bench.js`，量測著色器體積、初始化、CPU 與 WebGPU 耗時
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`：按 `bench.js` 匯出各階段截圖，指定 `--diff` 時輸出像素誤差統計
- `webc-3d preview <assetDir> [-p 3200]`：啟動帶深淺背景切換與幀率顯示的即時預覽服務
- `webc-3d audit <target>`：檢查建置目錄或網址；預設使用無頭 `chrome`，可用 `--browser webkit` 執行 macOS 離屏 WebKit、`--browser both` 執行無頭雙引擎；用 `--paths` 指定頁面，用 `--viewports` 指定視口，用 `--wait` 指定就緒後等待毫秒數；帶立體標題的首頁會在描邊結束後核驗字形對比度（網址模式無法捕捉載入初期錯誤）
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` 直接驗收元件，跳過網站建置與頁面稽核。若要單獨查看動畫，可執行 `webc-3d preview ui/Captcha3d`，點擊畫面即可重播。元件的 `bench.js` 可透過 `cssHeight` 指定高度，透過 `fixture()` 在 Bun 中產生範例位元組，瀏覽器端的 `poseMake(data)` 接收該範例。
- 交付前檢查網格、著色器、基準測試、關鍵幀與真實頁面，同一輪複用單個無頭瀏覽器或 Safari 自動化視窗，並在結束、報錯或收到中斷信號時釋放；預設使用無頭雙引擎 `both`（`chrome` + 離屏 `webkit`），僅在顯式指定 `--browser safari` 或 `all` 時拉起真實 Safari 視窗，支援 `WEBC_SAFARI_DRIVER=mcp` 呼叫系統 MCP 驅動、`WEBC_SAFARI_DRIVER=tp` 單獨驗證技術預覽版，失敗時返回非零狀態
- 離屏 `webkit` 驅動源碼位於 `native/webkit/`，首次執行自動使用 `zig cc`（回退 `/usr/bin/clang`）編譯並快取於 `.cache/webkit-runner`
- Safari 自動化未授權時，工具僅嘗試免互動授權；缺少權限或要求輸入密碼時直接報錯

## 著色器約束

- 僅使用英文識別符、十進制浮點常數與行註解；區塊註解會使壓縮失敗
- 保留入口名（`vertex`、`fragment`、`flatVertex`、`flatFragment`、`compute`）、屬性名與向量分量
- 修改壓縮規則後，使用 `webc-3d check` 與 `webc-3d shot --diff` 校驗編譯與畫面等價
