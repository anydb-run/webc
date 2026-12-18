# 點擊元素外部監聽

監聽頁面點擊事件，當點擊目標不在指定根節點內部時觸發回調，適用於浮層、下拉選單收起。

## 使用範例

```js
import { onOutTap } from './ui/outTap/_.js'

const un = onOutTap(menu_root, () => {
  closeMenu()
})
```

## 參數與返回值

- `root`：邊界容器節點，內部點擊不會觸發回調
- `fn(event)`：點擊外部區域時觸發的回調函數
- 傳回清理函數，用於移除全域點擊監聽
