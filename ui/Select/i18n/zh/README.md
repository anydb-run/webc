# 液态玻璃下拉选择器

纯函数定制的毛玻璃悬浮下拉选择控件，支持运行时动态更新选项文案、键盘方向键切换与外置点击关闭。

## 使用示例

```js
const { setVal, getVal, setOpts, unmount } = Select(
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
- 返回 `{ setVal, getVal, setOpts, unmount }`：设值、取值、动态刷新选项与卸载清理函数
