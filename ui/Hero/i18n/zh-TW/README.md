# 自適應首頁首屏布局

寬屏左側排標題、簡介和操作按鈕，右側放標誌。窄屏將標誌和標題並排居中，簡介和按鈕各佔一行。切換佈局時保留原有節點和動畫進度。

## 接入範例

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">為人工智慧而生的開發新範式</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">全部元件</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">文件</a>
      </div>
    </div>
  </div>
</section>
```

## 使用要點

- 元件只提供樣式，無需呼叫掛載函式。標誌可以是圖片，也可以是含畫布的容器。互動與清理由使用方負責。
- 簡介和操作區均可省略。窄屏下兩個按鈕等寬，單個按鈕佔滿操作區。長文案可換行。
- 在根節點設定 `--hero-title` 和 `--hero-title-sm` 調整寬屏和窄屏的標題字級。主按鈕沿用 `--bg-main`。

## 使用品牌字標

給根節點加上 `Branded`，用 `<h1><span>品牌名</span></h1>` 保留標題文本，並設定 `--hero-aspect` 為字標寬高比。字標 SVG 原始碼透過 JS `?raw` 匯入傳給 [Word3d](../../../Word3d/i18n/zh/README.md)，不再使用 `--hero-word`。窄螢幕從總寬度扣除間距，除以字標寬高比加一，取得圖示與字標的共用高度。若圖示四邊有等量透明留白，用 `--hero-inset` 指定單邊留白佔比。寬螢幕圖示依左側內容高度排列，在空間不足時限制尺寸。列印與強制顏色模式會顯示原始標題。

`--hero-wide` 和 `--hero-narrow` 分別控制中文寬螢幕文字區和窄螢幕整組內容的最大寬度。簡介用 `--hero-ink` 和 `--hero-edge` 控制字面與下緣顏色。模板在根節點按照當前譯文長度提供 `--hero-chars` 作為首屏初值；啟用 `heroView` 時會同時掛載純腳本組件 [textFit](../../../textFit/i18n/zh/README.md)，透過離屏畫布測量與動態規劃自動算出各語種最貼合寬度的 `--hero-size`。中文全形字最小 16 像素，窄螢幕最大 22 像素，寬螢幕最大 26 像素，短句透過字間留白對齊。

需要隨圖示運動時，使用 [立體字標](../../../Word3d/i18n/zh/README.md) 的標題結構。靜態後備圖由 [Stage3d](../../../Stage3d/i18n/zh/README.md) 透過 JS 傳入並按需掛載。[立體簡介](../../../Text3d/i18n/zh/README.md) 依閱讀順序描線，與字標同步著色。關閉動態效果時顯示原譯文。
