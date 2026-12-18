# 純粋な配列プロトコルに基づくクライアント側JSONインクリメンタルルーター

同一オリジン内のサイト内リンクをインターセプトし、純粋な配列データのロードによるリフレッシュなしのページ切替を実現します。並行キャンセル、メモリキャッシュ、ホバー時プリフェッチ、スクロール位置の記憶、404時のその場での切替、ロード進捗フックに対応しています。

## 使用例

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## パラメータとエクスポート

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：ルーターを初期化し、`[go, curState, cacheClear, unmount]` を返します。
- オプション設定：`main`（メインコンテナまたはセレクタ、デフォルトは `main.SiteMain`）、`skip_li`（プレフィックスをスキップ）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- ステータスコード：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- ルートタプルのインデックス：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- 返却タプルのインデックス：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
