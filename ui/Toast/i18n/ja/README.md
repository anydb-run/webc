# スタック表示の軽量メッセージ通知バー（通常とエラー状態に対応）

画面の右上に手動で閉じたり、自動で消えたりする通知バーをスタック表示します。WebとLynxに対応しています。

## 使用例

```js
import { toast, toastErr } from './Toast/_.js'

toast('変更を保存しました', 3)
toastErr('ネットワークリクエストに失敗しました')
```

## パラメータとエクスポート

- `toast(msg_or_render, timeout_s = 5, dom, cls)`：通知バーを表示し、閉じるための `close()` 関数を返します。`timeout_s = 0` の場合は自動で閉じません。
- `toastErr(msg_or_render, timeout_s = 5, dom)`：赤いエラーデザインの通知バーを表示します。
- デフォルトエクスポートは `toast` と同じです。
