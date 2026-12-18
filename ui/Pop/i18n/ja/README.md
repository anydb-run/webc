# 軽量なグラスモーフィズム・フローティングバブルツールチップコンポーネント

トリガー要素を囲むように上下左右の4方向へフローティングツールチップバブルをマウントし、ホバー、フォーカス、または制御されたアクティブ化時にスムーズに表示します。

## 使用例

```js
const [setOpen, unmount] = Pop(
  container,
  (trig) => $txt(trig, 'Hover me'),
  (tip) => $txt(tip, 'Tooltip content'),
  'top'
)
```

## パラメータと戻り値

- `dom`：マウント先のホストノード
- `triggerRender(trig)`：トリガー領域のコンテンツをマウントし、クリーンアップ関数を返すことができます
- `popRender(tip)`：バブルのコンテンツをマウントし、クリーンアップ関数を返すことができます
- `pos`：ポップアップ方向。`'top'`、`'bottom'`、`'left'`、`'right'` をサポートし、デフォルトは `'top'`
- `cls`：ルートノードに付加する追加クラス名
- `[setOpen, unmount]` を返します：`setOpen(open, extra_cls)` は制御された開閉および追加の状態クラス（例：`'Done'`）に使用し、`unmount()` はアンマウントとクリーンアップに使用します
