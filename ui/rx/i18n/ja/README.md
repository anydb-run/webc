# 最小限のレスポンシブ値コンテナと派生サブスクライブ

依存なしの純粋関数型レスポンシブシグナルコンテナ。WebとLynxの両環境に対応し、状態コンテナ、派生計算、副作用のバインディングを提供します。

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

- `val(init)`：レスポンシブ値を作成し、`[get, set, sub]` を返します。値が変わらない場合は `Object.is` によって通知が自動的にスキップされます。
- `calc(dep_li, fn)`：依存シグナルリストに基づいて派生計算値を生成し、`[get, unmount, sub]` を返します。
- `bind(src, fn)`：コールバックを直ちに1回実行し、その後の変化をサブスクライブします。アンサブスクライブ関数を返します。
