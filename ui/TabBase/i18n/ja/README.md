# 外観をカスタマイズ可能なタブナビゲーション

[Tab](https://webc.site/zh/ui/Tab) と [TabLine](https://webc.site/zh/ui/TabLine) は、この選択状態とキーボード操作を共有します。タブナビゲーションのみ必要な場合はそのまま使用できます。

```js
const { nav, setVal, setLabels, unmount } = TabBase(
  host,
  [['day', '日'], ['week', '週']],
  'day',
  (value, keyboard) => show(value)
)
```

- 各項目は順に、値、ラベル、および省略可能な `render(button, label)` です。レンダリングコールバックはクリーンアップ関数を返すことができます。
- 左右の方向キーでループして切り替え、`Home` と `End` で先頭と末尾を選択します。タブボタンは `.TabBtn` を使用し、選択時には `.A` が追加されます。
- `setVal(value, false)` で切り替える際は、4番目の引数 `onChange(value, keyboard)` をトリガーしません。5番目の引数 `onSelect(value, index, previous)` は外部ビューの同期に使用され、初期化時やサイレント切り替え時にも実行されます。初回呼び出し時の前項目のインデックスは -1 です。
- `setLabels(labels)` でラベルをその場で更新し、アンロード時には `unmount()` を呼び出します。

## パラメータとエクスポート

- `TabBase(dom, item_li, active_val, onChange, onSelect)` は `{ nav, setVal, setLabels, unmount }` を返します。`item_li` の各項目は `[value, label = '', render?]` であり、`render(button, label)` はクリーンアップ関数を返すことができます。`active_val` が存在しない場合は最初の項目が選択されます。
- `onChange(value, keyboard)` はユーザーによる切り替え時にトリガーされ、`keyboard` はキーボードによる切り替えであることを示します。`onSelect(value, index, previous)` は初期化時、ユーザーによる切り替え時、およびサイレント切り替え後にトリガーされ、初期化時の前項目のインデックスは -1 です。
- `setVal(value, notify = true, keyboard = false)` で選択値を更新し、`notify` が偽の場合は `onChange` を呼び出しません。`setLabels(label_li)` はインデックスに基づいてラベルのテキストを更新し、指定されていない項目は元のまま保持されます。
