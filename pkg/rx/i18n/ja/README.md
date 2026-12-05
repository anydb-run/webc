# @webc.site/rx

関数型コンポーネント向けの軽量リアクティブ・プリミティブライブラリ。クラスインスタンスではなく、配列の返却に基づいています。

可変状態コンテナ `val`、複数ソースから派生する値 `calc`、副作用バインディング `bind` を提供。すべて合わせてわずか30行、外部依存なし。

## 使用

[basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/rx/examples/basic.js) からのデモ：

```js
import { bind, calc, val } from '@webc.site/rx'

// 応答性値 [読み取り関数, 書き込み関数, 購読関数] と派生計算値を作成する
const [count, countSet, countSub] = val(1),
  [doubled, stopCalc, doubledSub] = calc(
    [[count, countSet, countSub]],
    (n) => n * 2
  ),
  unBind = bind([doubled, stopCalc, doubledSub], (v) =>
    console.log('doubled:', v)
  )

// ソースの状態を更新し、派生計算とバインドコールバックを自動的にトリガーします
countSet(3)

// サイドエフェクトのバインドと派生リスナーのクリーンアップ
unBind()
stopCalc()
```

## インターフェース

### val

`val(init)` は状態コンテナを作成し、3つ組 `[get, set, sub]` を返します：

- `get()`：現在の状態値を読み取ります
- `set(next)`：`Object.is` を用いて比較し、重複を排除します。値が変更された場合は、すべての購読者に通知して新しい値を返します。
- `sub(fn)`：変更コールバック `fn(cur)` を登録し、購読解除関数 `() => boolean` を返します

### calc

`calc(dep_li, fn)` 依存元配列に基づいて読み取り専用のリアクティブ値を派生させ、3つ組 `[get, stop, sub]` を返します：

- dep_li：依存状態リスト。各項目は `[get, ..., sub]` 形式のリアクティブソースです。
- fn(...values)：各依存の現在の値を受け取り、派生結果を計算する純粋関数です。
- `stop()`：一度にすべての上位依存関係のサブスクリプションを解除します。コンポーネントのアンロード時に呼び出すことができます。

### bind

`bind(src, fn)` は、直ちに現在の値で `fn(src[0]())` を1回呼び出し、その後の変更をサブスクライブします。

サブスクリプション解除関数を返します。コンポーネントの `unmount()` によるクリーンアップ処理と直接組み合わせることができます。
