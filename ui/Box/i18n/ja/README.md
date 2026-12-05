# モーダルポップアップ（オーバーレイ、閉じるボタン、Esc キーでの閉じに対応）

中央揃えのすりガラス調モーダル浮層。カスタムカード内容と閉じ時のコールバックに対応。

## 使用例

```js
import Box from './Box/_.js'
import { $add, $div, $txt } from '@webc.site/web'

const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'ヒント内容')
  $add(card, title)
  return () => {}
})
```

## パラメータ説明

- `render(card, boxClose)`：ポップアップ内容をマウントし、クリーンアップ用クロージャを返せる
- `dom`：マウント先コンテナ。デフォルトは `$root()` を使用
- `cls`：ルートノード `.Box` に付与する追加クラス名（例：`Wide` でワイドポップアップ）
- `onClose`：ポップアップ閉じ後の通知コールバック
- `closable`：オーバーレイ、右上ボタン、`Esc` キーによる閉じを許可するかどうか。デフォルト `true`
