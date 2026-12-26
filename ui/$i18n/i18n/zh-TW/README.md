# 依需載入詞典，切換語言時原地更新組件

組件透過 `$i18n` 訂閱文案。多個組件共用目前的語言，同源標籤頁則透過 `BroadcastChannel` 同步。需要語言選擇按鈕時，請搭配 [I18n](../../../I18n/i18n/zh/README.md) 使用。

## 切換語言

WebC 網站與獨立預覽會自動初始化。自行組裝應用時，請在掛載組件之前設定語言清單與來源語言。若省略第三個參數，`init` 會自動偵測初始語言。

```js
const lang_li = ['zh', 'en']
const unLang = init(lang_li, 'zh')
const un = onLang((lang) => {
  document.documentElement.lang = lang
})
setLang('en')
```

- 應用退出時，先呼叫 `un()` 取消自身的訂閱，再呼叫 `unLang()` 關閉跨標籤頁通道、清理快取並停止詞典綁定。重複初始化後，舊的清理函數不會關閉新實例。
- `init(lang_li, source, initial?)`：設定可用語言清單與來源語言；省略 `initial` 時會自動偵測，並回傳清理函數。無參數呼叫會停止監聽、關閉通道並清空快取。
- `LANG` 與 `LANG_LI` 分別代表目前的語言與可用語言清單。
- `langDetect(lang_li, source, candidate?)` 會依序比對指定的語言、本機儲存與瀏覽器偏好設定，最後回退到來源語言或清單中的第一個項目。
- `onLang(fn)` 在已有語言時會立即呼叫一次。解除安裝時，請呼叫其回傳的 `un()`。
- `setLang(code)` 會更新目前的語言並通知訂閱者。重複設定相同的語言時不會重新載入。

## 組件文案

```js
const un = $i18n((copy, failed) => {
  $txt(tip, has_error ? failed : copy)
})
```

`$i18n` 需要由 WebC 編譯器處理。回調參數對應組件來源語言 `_.nt` 的鍵。解除安裝時請呼叫 `un()`。執行期間會忽略切換語言前或解除安裝後才回傳的舊請求。目前請求失敗時，會保留已顯示的文案，將錯誤輸出到控制台中，並清除失敗的快取。下次載入該語言時可重新請求。直接安裝或從 CDN 匯入的組件已完成編譯。

## 載入方式

- 全站可使用 `setPacks(prefix, hash_li)`，其中 `hash_li` 的順序與語言清單一致。`setProdLoad(load)` 會註冊自訂載入器；`load(code)` 回傳一個 Promise，解析後為依組件編號排列的二維陣列，每個組件的詞條則依編譯順序排列。重新註冊會清空全站語言套件快取。
- `langWait(code)` 會預載全站語言套件。它會依照語言比對結果讀取快取，載入失敗時會拋出錯誤。開發模式下，請從 `$i18n/dev.js` 匯入 `devWait(comp_key, code)`，預載單一組件的詞典。
- `i18nReg(comp_id, apply)` 用於訂閱全站詞典；`i18nComp(meta_url, source, lang_li, base_rel, apply)` 用於訂閱獨立組件的詞典；`i18nDemo(source, lang_li, prefix, hash_li, apply)` 用於訂閱線上示範的詞典。三者皆會回傳清理函數，`apply` 會接收與組件對應的詞條陣列或物件。
- `@webc.site/ui/$i18n/dev.js` 還匯出 `i18nDev(key, apply)`、`i18nDevDrop(key)`、`devWait(key, code)` 與 `devWatch(path, refresh = i18nDevDrop)`。`devWatch` 會回傳停止函數，並在頁面隱藏時自動關閉事件流。組件原始碼統一使用 `$i18n`，開發編譯器會自動選擇開發入口；下載版與 CDN 版則不包含熱更新邏輯。
