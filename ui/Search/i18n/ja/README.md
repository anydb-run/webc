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

// 方式2：`$i18n`と連携して最新のロード関数をプッシュ（パネル表示中は即時反映）
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList(() => [[copy_title, copy_brief, '/Copy']])
})
```

## パラメータとエクスポート

- デフォルトエクスポート `Search(dom, source, pop_dom, onPick)`：検索ボタンとグローバルショートカットをマウントし、`[setList, unmount]` を返す。`setList(nextSource)` もロード関数を受け取る
- 名付きエクスポート `searchOpen(pop_dom, source, onPick, onClose, onPushSub)`：検索パネルを直接表示し、クローズ関数を返す
- `source(lang)`：`[name, brief, href?]` リストまたは Promise を返すロード関数。言語切替時に自動で再呼び出しされる
