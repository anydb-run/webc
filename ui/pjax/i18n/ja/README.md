# リフレッシュなしの SSG ページにおけるソフト遷移と孤島ライフサイクル

`ui/link` と Fetch + DOMParser に基づくプログレッシブ・エンハンスメント PJAX エンジン（Web 環境でのみ利用可能）：同一オリジンの遷移先 HTML を自動取得し、ヘッダーのスタイルと必要に応じたモジュールスクリプトを同期。旧ページの孤島をアンマウントし、新ページの孤島をマウントする。

## 使用例

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## 書き出しインターフェースと設定定数

- `pjaxInit(conf_li)`：`[[PJAX_XXX, val], ...]` 形式で設定を渡す（`PJAX_MAIN`、`PJAX_SKIP`、`PJAX_SWAP`、`PJAX_DONE`、`PJAX_CACHE`）。`[go, unmount]` を返す。
- `pjaxHook(key, mountFn)`：複数エントリーポイントにまたがる Bundle 間で、ページ孤島のマウントコールバック `mountFn(main, url, path, hash) => unmount` をべき等的に登録する。
- `pjaxGo(url)`：プログラム内からサイト内のリフレッシュなし遷移をトリガーする。
