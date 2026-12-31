# 行内で直接編集して保存

左側にはフィールド名と現在の値が表示され、空の場合はフィールド名のみ表示されます。鉛筆アイコンをクリックしてフォームを展開し、Enterキーで保存、Escキーでキャンセルします。フィールドのバリデーションは [Input](https://webc.site/zh/ui/Input) によって処理されます。送信が拒否された場合やリクエストに異常が発生した場合は、操作ボタンの上にメッセージが表示され、再試行のために下書きが保持されます。

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('都市')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('所在都市', '都市名を入力してください')
```

- `EditRow(dom, value, editor, onSaved?, render?)` は現在の文字列とエディタを受け取ります。デフォルトではテキストとして表示されますが、`render(dom, value)` を使用してアバターなどのコンテンツを表示することも可能です。オプションのクリーンアップ関数を返します。
- `editor(form, value)` は `[最初の入力ボックス, submit, unmount]` を返します。送信時に `submit()` を呼び出し、成功すると新しい表示文字列を返し、拒否されると `null` を返し、異常はそのままスローされます。非同期送信にも対応しており、失敗しても入力内容は保持されます。
- `init(title, invalid?, action?)` はフィールド名、拒否メッセージ、アイコンのヒントを更新し、編集中の内容は保持されます。外部ボタンから `start(button)` を呼び出して編集を開始することも可能です。
- 成功後は `onSaved(value)` が呼び出されます。`unmount()` を呼び出すとフォームと表示内容がクリーンアップされますが、すでに送信された保存は引き続き呼び出し元に通知されます。

## 表示行とフォームを単独で使用する場合

- `editLine(dom, onEdit, pos?)` は表示行を返します。`init(title, value, action)` を呼び出してテキストを更新します。左側の `leading` にはアバターをアタッチでき、`current` には現在の値が表示されます。鉛筆アイコンは [Pop](https://webc.site/zh/ui/Pop) を使用して操作ヒントを表示し、位置はデフォルトで左側です。鉛筆アイコンをクリックすると `onEdit` が呼び出され、ページを離れると `unmount()` が呼び出されます。
- `editForm(dom, editor, value, onSaved, onCancel)` は指定したコンテナ内にフォームをマウントし、`[init, unmount]` を返します。`init(invalid)` を呼び出して拒否メッセージを設定します。エディタは3番目の引数として保存ボタンを受け取ることができ、コンテンツが準備できるまで `disabled` を設定できます。
- 1行の短いテキストのみを修正する場合は、[InlineEdit](https://webc.site/zh/ui/InlineEdit) を直接使用できます。
