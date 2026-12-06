# 全体コマンドパレット検索コンポーネント

円形のすりガラス調検索ボタンとポップアップ形式のフィルターパネルを組み合わせたもの。`/` と `Cmd+K` ショートカット、キーボード上下キーでの選択、モバイル端末のソフトウェアキーボードへの適応レイアウトに対応。

## 使用例

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'ワンクリックでコピーするコンポーネント', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## パラメータとエクスポート

- デフォルトエクスポート `Search(dom, listGet, pop_dom, onPick)`：検索ボタンとグローバルショートカットをマウントし、`unmount()` を返す
- 名前付きエクスポート `searchOpen(pop_dom, listGet, onPick, onClose)`：検索パネルを直接ポップアップ表示し、クローズ関数を返す
- `listGet`：配列、または `[name, brief, href?]` リストを返す同期/非同期関数に対応
