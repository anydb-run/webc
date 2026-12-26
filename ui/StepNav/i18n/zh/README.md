# 在同一容器内前进和返回

每次打开下一页，先清理上一页的节点和监听。返回时调用指定函数重建页面，不缓存密码、验证码等表单内容。

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? '详情' : '列表', '返回列表')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, '查看详情')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` 挂载新页面，返回 `[header, un_li]`。将本页清理函数加入 `un_li`。
- 需要标题时调用一次 `header()`。用 `init(title, backLabel)` 更新文案，或将标签栏放入 `head`。调用 `setBack(fn)` 更改返回操作，传入 `undefined` 隐藏返回按钮。
- `nav.back()` 与点击返回按钮作用相同。离开容器调用 `nav.unmount()`。
