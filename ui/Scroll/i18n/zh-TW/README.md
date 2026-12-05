# 輕量雙端虛擬疊加捲動列容器

隱藏原生的捲動列，並在縱橫雙軸上繪製懸浮拖曳式滑桿，以相容 Web 與 Lynx 的 `scroll-view`。

## 使用範例

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## 參數與傳回值

- `dom`：外層設定高度或寬度的宿主節點
- 軸向：滾動方向，`'v'`（縱向）或 `'h'`（橫向）
- `cls`：附加樣式類別名稱
- 返回 `[inner, unmount, sync]`：內容容器、銷毀函數與尺寸重算函數
