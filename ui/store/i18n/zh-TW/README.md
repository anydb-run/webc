# 本機持久化鍵值讀寫

安全封裝瀏覽器的 `localStorage` 字串讀寫功能，相容 SSR 或無儲存權限的環境。

## 接入要點

傳入非空儲存鍵和值字串。`storeRead(key)` 在沒有記錄或儲存不可用時會回傳空字串。需要儲存結構化資料時，由呼叫方選擇編碼方式。不同組件使用獨立的鍵，避免覆蓋彼此的偏好。

## 使用範例

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## 匯出介面

- `storeRead(key)`：讀取字串鍵值，無儲存環境或值為空時回傳空字串
- `storeWrite(key, val)`：寫入字串鍵值，`key` 為空或環境不支援時靜默跳過
