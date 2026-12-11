# 本機持久化鍵值讀寫

安全封裝瀏覽器的 `localStorage` 字串讀寫功能，相容 SSR 或無儲存權限的環境。

## 使用範例

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## 匯出介面

- `storeRead(key)`：讀取字串鍵值，無儲存環境或值為空時回傳空字串
- `storeWrite(key, val)`：寫入字串鍵值，`key` 為空或環境不支援時靜默跳過
