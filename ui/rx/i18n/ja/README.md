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

- `hook(replay = false)`：`Set` を基にしたモジュール式のサブスクリプションバス `[on, emit]` を作成します。`replay` を有効にすると、後続の購読者は直近でトリガーされた引数を即座に受け取ります
- `val(init)`：レスポンシブ値を作成し、`[get, set, sub]` を返します。値が変わらない場合は `Object.is` によって通知が自動的にスキップされます。
- `calc(dep_li, fn)`：依存シグナルリストに基づいて派生計算値を生成し、`[get, unmount, sub]` を返します。
- `bind(src, fn)`：コールバックを直ちに1回実行し、その後の変化をサブスクライブします。アンサブスクライブ関数を返します。
