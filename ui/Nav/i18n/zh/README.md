# 透明悬浮吸顶导航栏

透明无边框的双侧插槽导航条，支持随滚动容器下滑自动收起、上滑浮出。

## 使用示例

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `scroll_view`：可选滚动监听容器，传入后启用下滑收起、上滑显示
- 返回 `[left, right, unmount]`：左右插槽容器与卸载清理函数
