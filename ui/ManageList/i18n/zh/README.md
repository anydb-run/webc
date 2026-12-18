# 带优先级和操作菜单的列表

按优先级从高到低显示，相同优先级保留原顺序。适合将当前账号或主要联系方式放在首行。原始列表不会被修改。

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['选择'])
  }
)
```

`render(item, { row, tools, menu, un_li })` 为每条数据执行一次。把主体挂到 `row`，头像或额外按钮挂到 `tools`。工具区为空时自动省略。

`menu([[pick, iconClass?], ...])` 使用 [DropMenu](https://webc.site/zh/ui/DropMenu)，选择后调用 `pick(trigger)`。返回的 `init(title, label_li)` 可原地更新文案。把额外监听和子组件清理函数加入 `un_li`，离开页面调用 `unmount()`。

## 参数与导出

`ManageList(dom, item_li, priority, render)` 返回卸载函数。

- `dom` 是挂载容器，`item_li` 是原始数据数组，`priority(item)` 返回数字优先级，按从高到低稳定排序，原始数组不会被修改。
- `render(item, context)` 为每条数据创建内容，`context` 包含 `row`、`tools`、`menu` 和 `un_li`。`row` 是主行节点，`tools` 是工具区节点，`un_li` 收集监听和子组件清理函数。
- `menu(action_li)` 创建操作菜单，`action_li` 的每项是 `[pick, iconClass?]`，返回 DropMenu 的初始化函数 `init(title, label_li)`。
