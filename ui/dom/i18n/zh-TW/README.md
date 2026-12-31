# 極簡原生 Web DOM 原語庫

零第三方依賴的瀏覽器原生 DOM 操作、事件綁定與冪等清理工具集，替代手寫樣板代碼並相容無頭 DOM 測試。

## 接入要點

建立節點後，使用 `$on` 儲存每個事件的解除綁定函式。以 `$un(un_li, onDone)` 將它們合成一個卸載函式，執行時按逆序釋放，再呼叫 `onDone`。需要替換局部檢視時，`$unClear(un_li)` 只清空目前清單，之後仍可繼續收集。

## 使用範例

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, '確定')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## 匯出介面

- 節點建立：`$new(tag, cls)`、`$svg(tag)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（自動設定 `type="button"`）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- 節點讀寫：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- 樹狀操作：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- 事件與清理：`$on(el, evt, fn, opt)`（支援 `tap -> click` 映射與被動滾動監聽）、`$hub(target, evt, fn)`（基於 `WeakMap + Set` 按目標事件共享單一原生監聽並在歸零時自動解綁）、`$esc(fn)`、`un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` 傳回可重複呼叫的卸載函式。首次卸載時先按逆序執行清理函式，再移除根節點。
- `$trimChildren(el, count)` 保留前 `count` 個子元素，移除多餘的尾部元素。清單更新後可重用既有節點。
- `$onEsc(el, close, enabled?)` 在釋放 Esc 鍵時阻止冒泡並呼叫 `close()`，輸入法組字期間則忽略。傳入判斷函式時，僅在 `enabled()` 為真時處理，其他情況交由外層繼續回應。傳回解除綁定函式。
- 從 `dom/resize.js` 預設匯入 `resizeBind`。`resizeBind(resize, ...el_li)` 以同一個 `ResizeObserver` 監聽多個節點，傳回中斷監聽的函式。
- 從 `dom/resize.js` 具名匯入 `watchLayout`。`watchLayout(onChange, ...el_li)` 同時監聽元素尺寸變化與 `document.fonts` 載入完成事件，回傳冪等清理函式。
- 從 `dom/detach.js` 具名匯入 `onDetach` 與 `onLeave`。`onDetach(el, onRemove)` 透過共用的延遲載入 `MutationObserver`，在已掛載節點脫離文件時回調一次；`onLeave(el, onRemove)` 合併節點卸載與非 BFCache 頁面的 `pagehide`，確保僅觸發一次。

## 捲動、等待與分層關閉

- 從 `dom/point.js` 預設匯入 `pointOn`。`pointOn(document, fn)` 訂閱全頁指標移動。傳入元素取代 `document` 可只接收該元素及其子節點上的移動。全頁共用同一輸入來源。支援原始指標更新時只監聽一次，其他環境由共享層統一轉換滑鼠與觸控輸入。回調讀取同一份座標、指標編號、類型與目標元素。呼叫返回的函數取消訂閱，最後一位訂閱者退出時解除監聽。
- `$lang(el)` 讀取自身或最近祖先的語言標籤。沒有宣告或標籤為空時回傳 `undefined`，適合傳給分詞器。
- `$pointX(rect, event, width = 1)` 與 `$pointY(rect, event, height = 1)` 直接使用已測量的矩形，單獨回傳橫向或縱向座標，不再次讀取佈局。
- `$point(el, event, width = 1, height = 1)` 將指標位置換算成元素內的 `[x, y]`。預設傳回相對位置，傳入原圖寬高可取得圖像座標。保留小數與越界值，以便拖曳時連續計算。
- `$motionReduce()` 傳回系統「減少動態效果」偏好設定的媒體查詢物件。讀取 `.matches` 可取得目前設定，監聽 `change` 以回應變化。環境缺少 `matchMedia` 時傳回 `undefined`。
- `$reveal(view, item, block = 'nearest')` 只捲動指定的縱向容器，讓目前選項進入可視區域。傳入 `'center'` 可將選項置中。適用於選單、搜尋結果與下拉清單。
- `$busy(el, active)` 設定或移除 `aria-busy`。`$loadBox(host, target?)` 在宿主容器內新增 [Load](https://webc.site/zh/ui/Load) 等待動畫，傳回佔位節點。預設將佔位節點標記為忙碌，傳入 `target` 時改為標記該容器。載入結束時移除佔位節點，並以 `$busy(target, false)` 清除外層容器的狀態。
- `$loadWait(task, signal)` 在等待彈窗模組時顯示懸浮的 `Load`，並傳回原任務的結果。使用前請匯入 `../Load/_.js`。任務結束或收到取消訊號時移除動畫。動態匯入仍會完成，掛載前應檢查 `signal.aborted`。
- 從 `dom/layer.js` 預設匯入 `layerBind`。浮層開啟時呼叫 `layerBind(mask, close)`，關閉或卸載時執行傳回的清理函式。[Box](https://webc.site/zh/ui/Box) 與 [Side](https://webc.site/zh/ui/Side) 共用關閉順序，每次按下 Esc 鍵只處理最後開啟的浮層。省略 `close` 可鎖定該層，避免誤關下層。
