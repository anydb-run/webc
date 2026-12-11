# 全体コマンドパレット検索コンポーネント

円形のすりガラス風検索ボタンとポップアップ式のフィルターパネルを組み合わせたUI。`/`と`Cmd+K`のショートカットキーに対応し、言語切り替え時に検索データソースをリフレッシュせずに自動更新、キーボードの上下キーによる選択、モバイル端末のソフトウェアキーボードへの適応レイアウトもサポートします。

## 使用例

```js
// 方法1：(lang) => リストローダーを渡すことで、言語切り替え時にデータのリフレッシュなしで自動更新
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// 方法2：`$i18n`と連携して最新のリストをプッシュ（パネルが開いている間は即座に反映）
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## パラメータとエクスポート

- デフォルトで`Search(dom, source, pop_dom, onPick)`をエクスポート。検索ボタンとグローバルショートカットキーをマウントし、`[setList, unmount]`を返します。
- 名前で`searchOpen(pop_dom, source, onPick, onClose)`をエクスポート。検索パネルを直接ポップアップ表示し、閉じるための関数を返します。
- `source`：`[name, brief, href?]`形式のリスト配列、または`(lang) => list | Promise<list>`形式の動的読み込み関数に対応。
