# 轻量原生下拉选择器

使用透明原生 `select` 叠加中性玻璃质感标签的轻量下拉控件，兼顾桌面与移动端原生弹出体验。

## 使用示例

```js
const [setVal, getVal, unmount] = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `opt_li`：选项列表，支持字符串数组或 `[value, label]` 二维数组
- `val`：默认选中值
- `onChange(val)`：选项变化回调
- 返回 `[setVal, getVal, unmount]`：设值、取值与卸载清理函数
