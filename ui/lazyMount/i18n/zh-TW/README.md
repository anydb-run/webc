# 異步模組掛載與重試載入器

載入時立即顯示 [Load](../Load/)，失敗時顯示重新嘗試按鈕。卸載後，遲到的結果會被忽略。

## 接入要點

必要參數是宿主和 `loader(signal)`。載入器回傳模組，模組的預設函數接收宿主，並可回傳卸載函數。載入成功或顯示重新嘗試按鈕後，都會執行可選的 `onReady()`。`errTextGet()` 提供重新嘗試文案。呼叫卸載函數後，遲到的模組不會再掛載。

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

## 同時載入模組和資料

`lazyView(host, load, render, failed?, onReady?, target?)` 在專用容器中顯示等待狀態。每次嘗試都會把新的 `AbortSignal` 傳給 `load`。成功後呼叫 `render(result)`，它可以回傳清理函數。需要自訂重新嘗試按鈕時傳入 `failed(button, host)`。`target` 指定標示忙碌狀態的節點。

在 [Box](../Box/) 的渲染回調中呼叫 `lazyDialog(card, load, render, failed?)`，會立即聚焦彈出視窗並標示 `aria-busy`。將回傳的清理函數交給彈出視窗，關閉時即可取消請求。

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
