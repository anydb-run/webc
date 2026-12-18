# スタック表示の軽量メッセージ通知バー（通常とエラー状態に対応）

画面の右上に、手動で閉じたり自動で消えたりするメッセージバーを重ねて表示します。

## 使用例

```js
toast('変更を保存しました', 3)
toastRender((body, close) => {
  body.textContent = 'カスタムコンテンツ'
  close()
})
toastErr('ネットワークリクエストに失敗しました')
```

## パラメータとエクスポート

- `toast(msg, timeout_s = 5, dom = null)`：プレーンテキストの通知バーを表示し、`close()` 関数を返します。`timeout_s = 0` の場合は自動で閉じません。
- `toastRender(render, timeout_s = 5, dom = null)`：`render(body, close)` でカスタムコンテンツを指定し、クリーンアップ関数を返します。
- `toastErr(msg, timeout_s = 5, dom = null)`：共通の基盤実装を使用し、赤いエラー表示のテキスト通知バーを表示します。
- デフォルトエクスポートは `toast` と同じです。
