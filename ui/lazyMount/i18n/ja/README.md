# 非同期モジュールのマウントとリトライローダー

ロード時に即座に [Load](../Load/) を表示し、失敗時は再試行ボタンを表示します。アンインストール後、遅れて届いた結果は無視されます。

## 導入のポイント

必須パラメータはホストと `loader(signal)` です。ローダーはモジュールを返し、モジュールのデフォルト関数はホストを受け取ってアンインストール関数を返すことができます。ロード成功時、または再試行ボタン表示後に、オプションの `onReady()` が実行されます。`errTextGet()` が再試行時のテキストを提供します。アンインストール関数を呼び出したら、遅れて届いたモジュールはマウントされません。

## 使用例

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => '読み込みに失敗しました。クリックして再試行'
)
```

## パラメータと戻り値

- `host`：マウント先のコンテナノード
- `loader`：Promise を返すモジュール読み込み関数 `() => import(...)`、デフォルトエクスポートが `(dom) => unmount` であること
- `onReady`：オプションの完了コールバック（マウント成功時、またはリトライボタンのレンダリング後にトリガー）
- `errTextGet`：オプションのエラーメッセージ取得関数 `() => string`
- `unmount()` クリーンアップ関数を返す。未完了の読み込みをキャンセルし、マウント済みの子ビューをアンマウント

## モジュールとデータの同時ロード

`lazyView(host, load, render, failed?, onReady?, target?)` は専用コンテナ内で待機状態を表示します。試行のたびに新しい `AbortSignal` を `load` に渡します。成功すると `render(result)` が呼び出され、クリーンアップ関数を返すことができます。カスタムの再試行ボタンが必要な場合は `failed(button, host)` を渡します。`target` でビジー状態を示すノードを指定します。

[Box](../Box/) のレンダリングコールバック内で `lazyDialog(card, load, render, failed?)` を呼び出すと、即座にダイアログへフォーカスが当たり `aria-busy` が付与されます。返されるクリーンアップ関数をダイアログに渡せば、閉じた際にリクエストをキャンセルできます。

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```
