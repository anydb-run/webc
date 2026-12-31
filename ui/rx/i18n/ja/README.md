# 最小限のレスポンシブ値コンテナと派生サブスクライブ

ゼロ依存の純関数的リアクティブシグナルコンテナで、状態コンテナ、派生計算、サイドエフェクトのバインディングを提供する。

## 使用例

```js
import { bind, calc, val } from './ui/rx/_.js'

const count = val(1),
  doubled = calc([count], (n) => n * 2),
  un = bind(doubled, (v) => console.log(v))
count[1](2)
un()
```

## エクスポートされるインターフェース

- `hook(replay = false)` は `[on, emit]` を返す。同一のコールバックが重複して購読された場合、登録は一度だけ行われる。`replay` を有効にすると、新規購読者は直ちに直前トリガーのパラメータを受け取る。
- `val(init)`：レスポンシブ値を作成し、`[get, set, sub]` を返します。値が変わらない場合は `Object.is` によって通知が自動的にスキップされます。
- `calc(dep_li, fn)`：依存シグナルリストに基づいて派生計算値を生成し、`[get, unmount, sub]` を返します。
- `bind(src, fn)`：コールバックを直ちに1回実行し、その後の変化をサブスクライブします。アンサブスクライブ関数を返します。

## オプションのコールバックの登録と解除

`setter(apply)` は、一つのオプションまたは一括で置き換えられるコールバックのグループに対して登録関数を作成する。例えば `let onError` と `const setOnError = setter((fn) => (onError = fn))` のように使う。`setOnError(fn)` を呼び出すと、今回の登録に対応する解除関数が返される。同じ関数を繰り返し設定しても、古い解除関数によって新規登録がクリアされることはない。`setOnError(null)` でコールバックをクリアできる。複数パラメータの登録では、`apply` は元の順序で全てのパラメータを受け取り、解除時にはグループ全体がクリアされる。

## 1回限りの呼び出し用オプション

`optionsNew(define, defaults)` は各呼び出しごとに独立したオプションを作成します。`define(update)` は名前付き設定メソッドのグループを返し、`update` は現在のインスタンスを更新してそれを返します。用法は [Markdown レンダリング](https://webc.site/zh/ui/markdown) を参照してください。

## タブをまたいだブロードキャスト

```js
import { bc } from './ui/rx/_.js'

const [post, on, close] = bc('my-app:updates')
const un = on((data) => console.log(data))
post(1)
un()
close()
```

`bc(name)` はブラウザネイティブの `BroadcastChannel` を使用する。`post(data)` は、同一オリジンで同名のチャンネルにある他のインスタンスへメッセージを送信する。このインスタンス自身が発信したメッセージは受信しない。`on(fn)` はアンバインド関数を返し、`close()` でチャンネルを閉じる。
