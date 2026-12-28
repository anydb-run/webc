# クライアントサイドルーティングとページ切り替え

必須の4つの関数でルーティングを初期化する。オプションの挙動を設定した後、`mount(main)` を呼び出してメインコンテナをバインドし、サイト内リンクのインターセプトを開始する。

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## 必須の4つの関数

- `routeParse(pathname, hash)` は `[lang, out, hash, canonicalPath?]` を返し、順に言語、ページ識別子、アンカー、正規化パスに対応する。
- `pageLoad(lang, out, signal)` はページデータを取得し、`[RT_OK, page_li, side_li?]` を返す。ページが見つからない場合は `[RT_NOT_FOUND, page_li]` を返し、ネットワークエラーの場合は `[RT_NET_ERR, err]` を返す。
- `viewLoad(page_li, is_nf, signal)` はビューモジュールを読み込む。`is_nf` は404ページかどうかを示す。
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` はビューをマウントし、必要に応じて当該ページのアンマウント関数を返す。

## オプション動作

- `setKeepScroll(['ui/index'])` で、スクロール位置を記憶する対象のリストをページ識別子で指定する。離脱時にパスとクエリパラメータで位置を保存し、通常リンクでの戻り時はビューマウント直後に復元する。アンカー付きリンクでは目標への定位を優先し、ブラウザの前進・後退では離脱時の位置を復元する。
- `setSkip(prefix_li)` でスキップ対象のパスプレフィックスを設定する。`setHashRoute(true)` はオフラインアンカールーティングに使用。`setCache(false)`、`setPrefetch(false)` でそれぞれページキャッシュとホバープリフェッチを無効にする。
- `setOnStart(fn)` で、リクエスト前に `fn(url)` を実行する。読み込み停止を指示する関数を返せる。`setInitialCleanup(fn)` で初期ページのアンマウントロジックを提供する。
- `setOnSwap(fn)` で、ビューの差し替え前に `fn(page_li, side_li, route_li, is_nf, signal)` を実行する。`setOnDone(fn)` で、完了後に `fn(url, canonicalPath, hash, is_nf)` を実行する。`setOnError(fn)` で、`fn(url, err)` を受け取る。

## ページ操作

`go(url, force?)` でナビゲーションを開始し、`curState()` で現在の位置を読み取り、`cacheClear()` でキャッシュをクリアする。アプリを離脱する際は `unmount()` を呼び出し、進行中のリクエストを中止、リスナーを削除し、現在のページをアンマウントする。
