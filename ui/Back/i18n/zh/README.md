# 圆形毛玻璃返回按钮

与全局工具按钮规格一致的圆形毛玻璃返回按钮，支持链接跳转与自定义点击回调。

## 使用示例

```js
const unmount = Back(nav_left, {
  href: '/',
  onTap: () => history.back()
})
```

## 参数与返回值

- `dom`：挂载宿主节点
- 可选配置对象 `{ href = '/', onTap = null }`：`href` 为跳转地址，传空字符串时渲染为可点击按钮；`onTap(e)` 为点击回调
- 返回值：`unmount()` 清理函数，移除节点并释放事件与语言订阅
