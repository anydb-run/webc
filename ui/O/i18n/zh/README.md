# 蓝圆环分区小标题

带 `#0071e3` 蓝色空心圆环标记的轻量章节标题，支持在右侧挂载附加控件插槽。

## 使用示例

```js
const [setTitle, unmount] = O(section_el, { title: '组件文档' })
```

## 参数与返回值

- `dom`：挂载宿主节点
- 可选配置对象 `{ title = '', rightRender = null }`：标题文字与右侧插槽渲染函数（可返回清理函数）
- 返回 `[setTitle, unmount]`：标题更新函数与卸载清理函数
