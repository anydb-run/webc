# 響應式文件與頁面對齊佈局骨架

純樣式響應式網格系統，複用 `Lg` 佈局令牌提供 `.PageW` 最大寬度對齊外框、三欄文件（`.DocGrid`）與雙欄示範（`.Col2`）排版規範。

## 使用範例

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## 樣式類別說明

- 沿用 `--w-max`（預設 `1360px`）與 `--pad-x`，並與 `.Nav` 保持左右像素級對齊（側邊欄等內容無需再進行負外邊距補償）
- `.DocGrid`：三欄撐滿 `.PageW`（`--w-side` + `minmax(0, 1fr)` + `--w-toc`），窄屏自動折疊右側 `.Toc` 並收攏為單欄
- `.DocGrid.NoSide`：無左側導覽時的雙欄佈局
- `.DocGrid.NoToc`：無右側目錄時釋放右列，允許主文區利用剩餘寬度（支援與 `.WideSide`、`.NoSide` 組合）
- `.DocGrid.WideSide`：加寬左側欄（`--w-side-wide`，適合時間軸卡片目錄），`860px` 以下收攏為單欄
- `.Col2`：雙欄等寬分欄容器（搭配 `.Col` 子欄使用），`900px` 以下收縮為單欄
