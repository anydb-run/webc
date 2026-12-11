# 計數徽章與狀態藥丸樣式

純樣式極簡藥丸徽章（`.Badge`），預設等寬數字排版，內建一般、主色、成功與警示語意變體。

## 使用範例

```js
import './ui/Badge/_.js'

const count = $span('Badge')
$txt(count, '12')
```

## 樣式類別說明

- `.Badge`：基礎灰色圓角計數藥丸，啟用 `tabular-nums` 等寬數字
- `.Badge.Main`：主藍色輕透狀態標籤
- `.Badge.Ok`：綠色輕透正向標籤
- `.Badge.Err`：紅色輕透警示標籤
