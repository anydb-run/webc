# 會隨頂部導覽調整位置與高度的吸頂側欄

為側欄加入 `.DocRail`，與正文並排置放。頁面捲動時，側欄停留在導覽列下方，內容過長時可獨立捲動。

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- 文件導覽、文章目錄與部落格時間軸可使用 [Scroll](https://webc.site/zh/ui/Scroll) 滾動清單，標題與篩選欄會固定在頂端。當清單超出可用高度時，滾動頁面或將游標移動到滑桿區域即可看到捲軸。切換文章時，目前項目會自動滾動至可視範圍內。
- `--nav-top` 控制吸頂位置，預設預留 82px。
- `--rail-gap` 控制底部留白，預設預留 20px。最大高度會從 `100dvh` 中扣除這兩段距離。
- [Menu](https://webc.site/zh/ui/Menu) 與 [Timeline](https://webc.site/zh/ui/Timeline) 已內建側欄樣式。多欄布局可搭配 [DocGrid](https://webc.site/zh/ui/DocGrid) 使用。
