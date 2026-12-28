# 404 錯誤頁面組件

置中的 404 提示與液態玻璃小幽靈互動組件，包含眼球追蹤、憤怒雷射發射與點擊爆炸重生彩蛋，支援透過 `setHref` 與 `$i18n` 原地切換目標地址與語言。

## 接入要點

靜態網站傳入首頁地址即可。單頁應用需要接管返回操作時，提供 `onHome(href, event)`。切換語言後呼叫 `setHref(next)`，回調會收到新地址。離開錯誤頁時呼叫 `unmount()`。

## 使用範例

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## 參數與傳回值

- `dom`：掛載目標容器元素
- `home_href`：傳回首頁連結地址，預設為 `'/'`
- `onHome(href, event)`：可選中斷返回按鈕點擊的回呼（常用於 PJAX 跳轉）
- 傳回值 `[setHref, unmount]`：`setHref(next_href)` 更新返回按鈕連結，`unmount()` 清理動畫循環、雷射/畫布層並銷毀組件
