---
title: Web 与 Lynx 双端 PAPI 与 CSS 归一化实践
date: 2026-11-25T09:00:00Z
---

# Web 与 Lynx 双端 PAPI 与 CSS 归一化实践

WebC 通过原子原语将同一份组件逻辑编译至浏览器 DOM 与 Lynx MTS/BTS 双线程运行时，在编译期自动完成样式裁剪与多语言拆分。

## 跨端关键边界

- 浏览器端保留 `backdrop-filter`、`list-style` 与微交互状态过渡，构建原生液态玻璃质感
- Lynx 端经由 `lynxCss` 插件自动剔除仅 Web 生效的属性与选择器，并展开简写规则
- 编译期 `$i18n` 重写消除运行时词典拼接开销，支持零刷新实时切换语言
