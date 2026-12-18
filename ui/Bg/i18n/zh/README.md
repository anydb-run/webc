# 无缝丝绸柔光画布背景

提供全站统一的浅灰白丝绸柔光背景与基础排版重置，可通过 `.Bg` 复用于独立画布容器。

## 接入要点

在应用入口导入一次 `import './ui/Bg/_.js'` 即可应用全页背景和字体规则。局部容器用 `Bg` 类。没有挂载回调或卸载句柄。

## 使用示例

```js
const canvas = $div('Bg')
```

## 样式说明

- 在 `@layer base` 中统一设置 `html, :host` 全局无衬线可变字体 `t`、平滑滚动与字体微调，避免覆盖组件局部优先级
- 自动设置 `html, body` 固定视口背景 `svg/bg.svg` 与主墨色 `var(--c-ink, #111)`
- 为 `code, kbd, samp, pre` 与 `.Mono` 工具类（含 `.Mono > input` / `.Mono > textarea`）统一配置等宽字体 `c`，并为表单控件开启 `font-family: inherit`
- 样式类 `.Bg` 可直接用于局部区块的背景填充
