# 計數徽章與狀態藥丸樣式

純樣式玻璃微型藥丸徽章（`.Badge`），與 `.BtnC`/`.BtnP` 共用玻璃面（`--bg-ctl`）、髮絲邊框與柔和陰影，預設等寬數字排版，內建一般、主色、成功與警示語意變體。

## 使用範例

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## 樣式類別說明

- `.Badge`：基礎玻璃計數藥丸（`20px` 高），啟用 `tabular-nums` 等寬數字
- `.Badge.Main`：主色描邊文字標籤
- `.Badge.Ok`：綠色描邊文字標籤
- `.Badge.Err`：紅色描邊文字標籤
