# 在同一個容器內前進與返回

每次開啟下一頁，先清除上一頁的節點與監聽器。返回時呼叫指定函式重建頁面，不快取密碼、驗證碼等表單內容。

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? '詳情' : '清單', '返回清單')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, '檢視詳情')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` 掛載新頁面，回傳 `[header, un_li]`。將本頁的清理函式加入 `un_li`。
- 需要標題時呼叫一次 `header()`。使用 `init(title, backLabel)` 更新文字，或將標籤欄放入 `head`。呼叫 `setBack(fn)` 變更返回動作，傳入 `undefined` 可隱藏返回按鈕。
- `nav.back()` 與點擊返回按鈕的效果相同。離開容器時呼叫 `nav.unmount()`。
