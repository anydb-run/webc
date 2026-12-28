# 双向绑定本地存储与页面状态

在浏览器中按键名绑定字符串。复用 [store](https://webc.site/zh/ui/store) 读写 localStorage、[rx](https://webc.site/zh/ui/rx) 同步同页实例，以及 [dom](https://webc.site/zh/ui/dom) 共享跨标签页的 storage 监听。

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` 传入非空键名和更新函数。首次绑定时立即调用 `apply(value)`。没有记录或存储不可用时传入空字符串。
- `save(value)` 写入字符串并通知其他同名绑定，不回写发起方。重复值不通知。跨标签页修改或清除记录时重新读取该键。
- 不同字段使用不同键名。存储不可用时仍可同步当前页面的已挂载实例。
- `unbind()` 解除绑定并停用本次返回的写入函数。可以重复调用。
