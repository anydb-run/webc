# 輕量安全的 Markdown 渲染元件

將 Markdown 文字渲染為無縫畫布排版節點，過濾危險的連結協定，並內嵌 `Code` 程式碼區塊與複製按鈕。

## 使用範例

```js
const [setMd, unmount] = Md(host, '# 標題\n\n正文內容')
```

## 參數與匯出

- 預設匯出 `Md(dom, md_text)`：掛載文件容器並傳回 `[setMd, unmount]`
- 具名匯出 `mdSplit(md_text)`：擷取首行 `# ` 作為簡介，傳回 `[brief, body]`
- 具名匯出 `mdRender(host, md_text)`：直接將內容渲染至指定節點並傳回清理函式
- 命名导出 `mdHydrate(root)`：為靜態渲染的 `pre.MdCode` 代碼區塊自動包覆容器並掛載 `Copy` 複製按鈕，傳回解除安裝函式
