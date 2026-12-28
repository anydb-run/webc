# 堆叠式轻量消息提示条（支持普通与错误态）

在屏幕右上角堆叠展示可手动关闭或自动消失的消息浮条。

## 接入要点

一条文本用 `toast(msg)` 或 `toastErr(msg)`。需要内嵌操作时用 `toastRender(render)`，`render(body, close)` 可返回清理函数。持续提示将超时设为 0，并保存返回的关闭函数，在任务结束时调用。

## 使用示例

```js
toast('已保存修改', 3)
toastRender((body, close) => {
  body.textContent = '自定义内容'
  close()
})
toastErr('网络请求失败')
```

## 参数与导出

- `toast(msg, timeout_s = 5, dom = null)`：显示纯文本提示条并返回 `close()` 关闭函数，`timeout_s = 0` 时不自动关闭
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` 自定义内容并返回清理函数
- `toastErr(msg, timeout_s = 5, dom = null)`：共用底层实现，显示红色错误样式文本提示条
- 默认导出同 `toast`
