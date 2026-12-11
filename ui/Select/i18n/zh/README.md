# 液态玻璃下拉选择器

纯函数定制的毛玻璃悬浮下拉选择控件，支持运行时动态更新选项文案、键盘方向键切换与外置点击关闭。

## 使用示例

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  {
    val: 'bun',
    onChange: (val) => console.log(val)
  }
)
```

## 参数与返回值

- `dom`：挂载宿主节点
- `opt_li`：选项列表，支持字符串数组、`[value, label]` 或 `[value, label, meta]`（`meta` 为右侧弱化的辅助文字，如篇数，使用等宽数字）
- 可选配置对象 `{ val = '', onChange = null }`：默认选中值与选项变化回调
- 选项节点带 `data-val`（值）、`.OptTxt`（文案）与可选 `.OptMeta`（辅助文字），便于克隆后按 DOM 重新水合
- 返回 `{ setVal, getVal, setOpts, unmount }`：设值、取值、动态刷新选项与卸载清理函数
