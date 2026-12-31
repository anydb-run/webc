# 浮动标签液态玻璃输入框

基于纯 CSS 实现的浮动标签输入框，未输入时标签居中充当占位提示，聚焦或已有内容时平滑缩放上浮为顶部标签；同时导出轻量挂载函数，在切换语言时原地刷新标签与提示而不丢失输入内容和焦点。

## 接入要点

挂载只需要容器。默认生成空文本框。`init(label, hint?)` 一次设置浮动标签和聚焦提示，输入值、必填和禁用状态直接通过原生输入框控制。移除表单前调用 `unmount()`。

密码可使用 [InputPassword](https://webc.site/zh/ui/InputPassword)，验证码可使用 [InputCode](https://webc.site/zh/ui/InputCode)。密码框和绑定到已有账号的验证码框都返回 `[input, init, unmount]`。

## 使用示例

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

静态 HTML 页面也可直接书写如下结构复用纯 CSS 样式：

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## 接口与参数

- `Input(dom, val = '', type = 'text', cls = '')`：向 `dom` 挂载 `<label class="Input">` 并返回 `[ipt, init, unmount]`
- `ipt`：原生 `<input>` 元素，可直接读写 `.value` 或设置 `.disabled = true`
- `init(label, hint?)` 原地更新文案，保留输入内容和焦点。省略提示时清除旧提示，并保留 CSS 状态切换需要的空格。
- `unmount()`：卸载节点并清理

## 样式类与状态说明

- `.Input`：默认 `52px` 高度液态玻璃浮标输入框，支持 RTL 逻辑定位与悬浮聚焦光环
- `.Input.Sm`：紧凑型 `42px` 高度与 `10px` 圆角，适合工具栏与表单组合行
- `.Input.Mono`：输入内容切换为等宽字体 `--font-mono`，标签保持常规无衬线字体
- `.Input.Err`：错误校验状态，边框、聚焦光环、光标与浮动标签统一切换为警示红色
- `input:disabled`：自动呈现禁用态半透明灰底与禁用光标

## 组合输入框

- `.InputStack` 纵向排列表单控件，让错误提示紧跟对应的输入框。可通过 `--input-gap` 改变间距。
- `.InputRow` 让输入框与区号选择器、验证码按钮等控件并排显示，输入框占据剩余宽度。
- 从 `Input/action.js` 默认导入 `inputAction`，配合 [Btn](https://webc.site/zh/ui/Btn) 使用。`inputAction(dom, icon, value?, type?, cls?)` 返回 `{ input, init, row, button, unmount }`。传入按钮的图标类名，再为按钮设置无障碍名称和点击行为。密码显示开关和日期选择器共用这套结构。
- 组合行加上 `.InputGroup` 后，错误提示会放在整行下方。区号、验证码按钮和密码显示开关会留在原位。

## 错误提示

输入时隐藏旧提示。已填写的内容在失焦时检查格式，空的必填项在提交或调用 `reportValidity()` 时提示。多个字段同时出错时，焦点回到第一个错误字段。提示通过 `aria-errormessage` 关联到输入框，保留已有的 `aria-describedby`。

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? '用户名不能包含 @' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('用户名')
inputRequired(name)
```

- `inputRequired(input)` 设置必填。普通文本框没有自定义格式时，还会拦截纯空白内容。密码保留用户输入的空格。
- `inputValidity(input, message, show?)` 立即更新原生校验并返回当前显示的提示。输入时传 `false` 暂缓显示，选错文件等需要立即提示的场景传 `true`。切换语言时省略第三个参数以保留显示状态。空字符串清除自定义错误，原生必填和格式检查仍然生效。
- `Input` 自动绑定提示。独立的原生控件可在挂载后调用 `const unbind = inputFeedback(input)`，例如头像文件选择器。移除前调用 `unbind()`。
- 多个字段共同决定的结果可用 `errorBox('EditError')` 创建表单级提示节点，由表单在失败时写入文字，重新输入或重试时清空。网络异常和保存失败不会改变字段的原生有效性。
