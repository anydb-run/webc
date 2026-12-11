# 浮动标签液态玻璃输入框

基于纯 CSS 实现的浮动标签输入框，未输入时标签居中充当占位提示，聚焦或已有内容时平滑缩放上浮为顶部标签；同时导出轻量挂载函数，在切换语言时原地刷新标签与提示而不丢失输入内容和焦点。

## 使用示例

```js
const [in_email, setEmail, un_email] = Input(form, { type: 'email' }),
  [in_pass, setPass, un_pass] = Input(form, { type: 'password' }),
  [in_url, setUrl, un_url] = Input(form, {
    val: DEFAULT_URL,
    type: 'url',
    cls: 'Sm Mono'
  }),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

静态 HTML 页面也可直接书写如下结构复用纯 CSS 样式：

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## 接口与参数

- `Input(dom, { val = '', type = 'text', cls = '' })`：向 `dom` 挂载 `<label class="Input">` 并返回 `[ipt, set, unmount]`
- `ipt`：原生 `<input>` 元素，可直接读写 `.value` 或设置 `.disabled = true`
- `set(label, hint?)`：原地更新浮动标签文本；传入 `hint` 时同步更新聚焦次级提示（未传或空值时自动保持 `' '` 以驱动 CSS 状态切换）
- `unmount()`：卸载节点并清理

## 样式类与状态说明

- `.Input`：默认 `52px` 高度液态玻璃浮标输入框，支持 RTL 逻辑定位与悬浮聚焦光环
- `.Input.Sm`：紧凑型 `42px` 高度与 `10px` 圆角，适合工具栏与表单组合行
- `.Input.Mono`：输入内容切换为等宽字体 `--font-mono`，标签保持常规无衬线字体
- `.Input.Err`：错误校验状态，边框、聚焦光环、光标与浮动标签统一切换为警示红色
- `input:disabled`：自动呈现禁用态半透明灰底与禁用光标
