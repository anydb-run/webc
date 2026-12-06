# WebC

面向 Web 與 Lynx 的極簡函數式跨端元件、零運行時開銷編譯期多語言以及靜態 HTML + 動態孤島站群引擎。

## 核心設計

- 零運行時框架耦合：元件僅導出純函數 `(dom, ...args) => unmount`，透過細粒度 `$` 原語同步驅動 Web DOM 與 Lynx Element PAPI
- 編譯期 `$i18n` 宏：構建階段將多語言文案直接編譯為數字槽位與零散閉包開銷的按需分片語言包
- 零依賴分發鏈：`webc dl` 與 `webc pub` 生成無需 npm 安裝、可直接瀏覽器 ESM URL 導入或本地拷貝使用的元件原始碼
- 靜態優先、動態孤島（SSG + Islands）：核心文件、導航、元件目錄與公式 MathML 在構建時直出完整語義 HTML，搜尋、語言切換、程式碼複製與元件沙盒由輕量孤島漸進式增強

> [!TIP]
> 在終端執行 `bun dev` 即可在 `http://127.0.0.1:3000` 實時預覽本站點，支援 `.md`、`.pug`、`.nt` 熱更新。

## 快速上手

```sh
bun dev
bun site --ext .html --preview
```
