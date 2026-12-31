# 自适应首页首屏布局

宽屏左侧排标题、简介和操作按钮，右侧放标志。窄屏将标志和标题并排居中，简介和按钮各占一行。切换布局时保留原有节点和动画进度。

## 接入示例

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">为人工智能而生的开发新范式</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">全部组件</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">文档</a>
      </div>
    </div>
  </div>
</section>
```

## 使用要点

- 组件只提供样式，无需调用挂载函数。标志可以是图片，也可以是含画布的容器。交互与清理由使用方负责。
- 简介和操作区均可省略。窄屏下两个按钮等宽，单个按钮占满操作区。长文案可换行。
- 在根节点设置 `--hero-title` 和 `--hero-title-sm` 调整宽屏和窄屏的标题字号。主按钮沿用 `--bg-main`。

## 使用品牌字标

给根节点加 `Branded`，用 `<h1><span>品牌名</span></h1>` 保留标题文本，并设置 `--hero-aspect` 为字标宽高比。字标 SVG 源码通过 JS `?raw` 导入传给 [Word3d](../../../Word3d/i18n/zh/README.md)，不再使用 `--hero-word`。窄屏从总宽扣掉间距，除以字标宽高比加一，得到图标和字标的共同高度。若图标四边有等量透明留白，用 `--hero-inset` 指定单边留白占比。宽屏图标按左侧内容高度排列，在空间不足时限制尺寸。打印和强制颜色模式会显示原始标题。

`--hero-wide` 和 `--hero-narrow` 分别控制中文宽屏文字区和窄屏整组内容的最大宽度。简介用 `--hero-ink` 和 `--hero-edge` 控制字面与下缘颜色。模板在根节点按照当前译文长度提供 `--hero-chars` 作为首屏初值；启用 `heroView` 时会同时挂载纯脚本组件 [textFit](../../../textFit/i18n/zh/README.md)，通过离屏画布测量与动态规划自动算出各语种最贴合宽度的 `--hero-size`。中文全角字最小 16 像素，窄屏最大 22 像素，宽屏最大 26 像素，短句通过字间留白对齐。

需要随图标运动时，使用 [立体字标](../../../Word3d/i18n/zh/README.md) 的标题结构。静态后备图由 [Stage3d](../../../Stage3d/i18n/zh/README.md) 通过 JS 传入并按需挂载。[立体简介](../../../Text3d/i18n/zh/README.md) 按阅读顺序描线，与字标同步注色。关闭动态效果时显示原译文。
