# 液态玻璃基础材质与设计令牌

提供全站统一的 `:root` CSS 设计变量令牌与 `.Lg` 半透明液态玻璃表面类，支持宿主覆写变量定制主题。

## 使用示例

```js
const panel = $div('Lg')
```

## 内置变量与样式

- 色彩令牌：`--c-ink`、`--c-title`、`--c-txt`、`--c-sub`、`--c-muted`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`、`--c-line-h`
- 表面渐变：`--bg-glass`、`--bg-card`、`--bg-card-h`、`--bg-pop`、`--bg-code`、`--bg-main`、`--bg-err`
- 阴影与字体：`--sh-in`、`--sh-card`、`--sh-pop`、`--font-mono`
- 样式类 `.Lg`：半透明毛玻璃背景、细边框与顶部内高光
- 样式类 `.LgDock`：悬浮冷雾凹槽玻璃底座（适用悬浮导航栏与工具条）
- 样式类 `.LgPanel`：侧栏轻磨砂无外阴影面板容器
