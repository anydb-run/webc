# パスワードの入力内容を表示できる入力ボックス

`webc add InputPassword` を実行します。このコンポーネントは、[Input](https://webc.site/zh/ui/Input) のフローティングラベルとネイティブ入力ボックスを再利用します。右側の目のアイコンをクリックすると表示/非表示を切り替え、入力値とカーソル位置は保持されます。

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('新しいパスワード', '新しいパスワードを入力してください')
```

- `InputPassword(dom, value?, cls?)` はデフォルトでパスワードを非表示にし、初期値は空です。`cls` は `Sm` や `Err` などの [Input スタイル](https://webc.site/zh/ui/Input) をサポートします。
- ログイン時はデフォルトで `current-password` を使用します。登録時やパスワードリセット時には、`input.autocomplete` を `new-password` に設定してください。
- `init(label, hint?)` はラベルとフォーカス時のヒントを一度に更新します。ヒントを省略すると古いヒントがクリアされます。`$i18n` のコールバック内から呼び出すことも可能です。表示ボタンのスクリーンリーダー用テキストはコンポーネント側で自動的に更新されます。
- `input.disabled = true` と設定すると、表示ボタンが非表示になります。`unmount()` を呼び出すと、パスワードがクリアされ、ノードとリスナーが削除されます。
