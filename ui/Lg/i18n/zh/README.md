# 液态玻璃基础材质与设计令牌

提供全站统一的 `:root` CSS 视觉与布局变量令牌，以及 `.Lg` 半透明液态玻璃表面类，支持宿主覆写变量一键定制主题与页宽。

## 接入要点

在使用玻璃材质的组件入口导入 `./ui/Lg/_.js`。直接给容器加 `Lg` 类，或在组件样式中引用下列变量。主题覆盖应放在对应容器上，无需注册 JavaScript 回调。

## 使用示例

```js
const panel = $div('Lg')
```

## 通用图标

使用 `mask-image` 引用 `--ico-chevron`（折线箭头）、`--ico-check`（对勾）或 `--ico-clear`（圆形清除），用 `currentColor` 跟随文字颜色。折线箭头默认向右。设置 `scale var(--ico-forward-x) 1` 表示前进，设置 `scale var(--ico-back-x) 1` 表示返回。方向跟随最近的 `dir="rtl"` 或 `dir="ltr"` 容器。

## 内置变量与样式

- 色彩令牌：`--c-ink`、`--c-txt`、`--c-sub`、`--c-meta`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`
- 表面渐变与标题质感：`--bg-glass`、`--bg-main`、`--bg-head`、`--sh-head`，以及统一定义的复用渐变 `--bg-ctl`（按钮/选择器玻璃面）、`--bg-err`（警示红）、`--bg-hint`（主题色淡染）、`--bg-lift`/`--bg-lift-hot`（浅色抬升面与悬停）、`--bg-code`（代码底）；组件直接 `var(--bg-*)` 引用，不再各自写兜底渐变
- 布局与节奏令牌：`--w-max`（全局最大容器宽，默认 `1360px`）、`--pad-x`（桌面 `24px` / 移动端 `16px`）、`--sp-sec`（章节标题上留白 `16px` / 移动端 `14px`）、`--nav-top`（吸顶侧栏顶部偏移 `68px`，`:root.NavHide` 收起态自动切换为 `16px`）
- `.Lg` 提供半透明毛玻璃背景、细边框与顶部高光。
- `.LgPanel` 提供下拉浮层的边框、阴影和视口尺寸限制。`.LgOption` 用 Flex 将选项名称和辅助文字分列对齐。
- `.LgEllipsis` 将超出可用宽度的单行文字显示为省略号。放在嵌套的 Flex 容器内时，给需要收缩的父项设置 `min-width: 0`。
