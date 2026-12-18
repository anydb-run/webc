# 異步模組掛載與重試載入器

純 JS 異步沙盒掛載工具，掛載期間自動展示純 CSS [Load](../Load/) 載入動畫，並處理動態 `import()` 的競態取消、錯誤擷取與點擊重新嘗試按鈕渲染，在卸載時自動回收子模組的生命週期。

## 使用範例

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => '載入失敗，點擊重試'
)
```

## 參數與傳回值

- `host`：掛載容器節點
- `loader`：傳回 Promise 的模組載入函數 `() => import(...)`，需預設匯出 `(dom) => unmount`
- `onReady`：選填完成回調（成功掛載或渲染重試按鈕後觸發）
- `errTextGet`：選填失敗文案讀取函數 `() => string`
- 傳回 `unmount()` 清理函數，取消未完成載入並卸載已掛載子檢視
