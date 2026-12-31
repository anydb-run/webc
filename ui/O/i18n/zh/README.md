# 蓝圆环分区小标题

带 `#0071e3` 蓝色空心圆环标记的轻量章节标题，支持在右侧挂载附加控件插槽。

## 接入要点

只传 `O(dom, title)` 即可生成小节标题。需要在右侧放操作按钮时提供 `rightRender(extra)`，把事件解绑函数作为返回值交给标题组件清理。`setTitle(text)` 更新标题时保留右侧内容。

## 使用示例

```js
const [setTitle, unmount] = O(section_el, '组件文档')
```

## 参数与返回值

- `dom`：挂载宿主节点
- `title`：标题文字
- `rightRender(extra)`：可选右侧插槽渲染函数，可返回清理函数
- 返回 `[setTitle, unmount]`：标题更新函数与卸载清理函数
