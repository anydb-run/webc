# 堆疊式輕量訊息提示條（支援普通與錯誤態）

在螢幕右上角堆疊展示可手動關閉或自動消失的訊息浮條，相容 Web 與 Lynx。

## 使用範例

```js
import { toast, toastErr } from './Toast/_.js'

toast('已儲存修改', 3)
toastErr('網路請求失敗')
```

## 參數與匯出

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：顯示提示條並返回 `close()` 關閉函數，`timeout_s = 0` 時不自動關閉
- `toastErr(msg_or_render, timeout_s = 5, dom)`：顯示紅色錯誤樣式提示條
- 預設匯出同 `toast`
