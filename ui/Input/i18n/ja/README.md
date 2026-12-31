# 浮動ラベルの液体ガラス風入力ボックス

純粋な CSS のみで実装した浮動ラベル入力ボックスです。未入力の状態ではラベルが中央に配置されプレースホルダーとして表示され、フォーカスされた場合や内容が入力されている場合はスムーズに縮小・上方へ移動して上部ラベルになります。また、軽量なマウント関数もエクスポートするため、言語を切り替える際に、入力内容やフォーカスを失うことなくラベルとヒントをその場で更新できます。

## 接続の要点

マウントにはコンテナのみが必要です。デフォルトでは空のテキストボックスが生成されます。`init(label, hint?)` でフローティングラベルとフォーカス時のヒントを一度に設定します。入力値、必須項目、無効状態は、ネイティブのインプット要素で直接制御してください。フォームを削除する前に `unmount()` を呼び出します。

パスワードには [InputPassword](https://webc.site/zh/ui/InputPassword) を、認証コードには [InputCode](https://webc.site/zh/ui/InputCode) を使用できます。パスワード入力欄と既存のアカウントに紐付けられた認証コード入力欄は、いずれも `[input, init, unmount]` を返します。

## 使用例

```js
const [in_email, initEmail, un_email] = Input(form, '', 'email'),
  [in_pass, initPass, un_pass] = InputPassword(form),
  [in_url, initUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    initEmail(email)
    initPass(pass, pass_hint(8))
    initUrl(verify_url)
  })
```

静的 HTML ページでも、以下のような構造を直接記述することで純粋な CSS スタイルを再利用できます：

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span class="LgEllipsis">Email</span>
</label>
```

## インターフェースとパラメータ

- `Input(dom, val = '', type = 'text', cls = '')`：`dom` に `<label class="Input">` をマウントし、`[ipt, init, unmount]` を返します。
- `ipt`：ネイティブの `<input>` 要素です。`.value` を直接読み書きしたり、`.disabled = true` を設定したりできます
- `init(label, hint?)` は、入力内容とフォーカス状態を維持したまま、その場でラベルテキストを更新します。ヒントを省略した場合、古いヒントはクリアされますが、CSS の状態遷移に必要な空白は保持されます。
- `unmount()`：ノードをアンマウントし、クリーンアップします

## スタイルクラスと状態の説明

- `.Input`：デフォルトで高さ `52px` の液体ガラス風浮動入力ボックスです。RTL ロジックによる配置と、ホバー・フォーカス時の光輪をサポートします
- `.Input.Sm`：コンパクトな高さ `42px`、角丸 `10px` のスタイルです。ツールバーやフォームの複合行に適しています
- `.Input.Mono`：入力内容が等幅フォント `--font-mono` に切り替わります。ラベルは通常のサンセリフフォントのままです
- `.Input.Err`：エラー検証状態です。境界線、フォーカス光輪、カーソル、浮動ラベルがすべて警告用の赤色に切り替わります
- `input:disabled`：無効状態が自動的に適用され、半透明のグレーの背景と無効カーソルが表示されます

## 入力欄の組み合わせ

- `.InputStack` はフォームコントロールを縦に並べ、エラーメッセージを対応する入力欄の直後に表示します。`--input-gap` で間隔を変更できます。
- `.InputRow` は、入力欄を国番号セレクターや認証コードボタンなどのコントロールと横に並べて表示し、入力欄が残りの幅をすべて占有します。
- `Input/action.js` から `inputAction` をデフォルトでインポートし、[Btn](https://webc.site/zh/ui/Btn) と組み合わせて使用します。`inputAction(dom, icon, value?, type?, cls?)` は `{ input, init, row, button, unmount }` を返します。ボタンにアイコンのクラス名を渡し、さらにアクセシビリティ用の名称とクリック時の動作を設定します。パスワード表示の切り替えや日付セレクターもこの構造を共有しています。
- 組み合わせ行に `.InputGroup` を追加すると、エラーメッセージが行全体の下に表示されます。国番号、認証コードボタン、パスワード表示の切り替えボタンは元の位置に保持されます。

## エラーメッセージ

入力中は古いメッセージを非表示にします。既に入力済みの内容は、フォーカスが外れたときに形式をチェックします。空の必須項目は、送信時または `reportValidity()` の呼び出し時にメッセージを表示します。複数のフィールドで同時にエラーが発生した場合、フォーカスは最初のエラーフィールドに戻ります。メッセージは `aria-errormessage` を介して入力欄に関連付けられ、既存の `aria-describedby` は保持されます。

```js
const [name, label, drop] = Input(form),
  check = () => {
    const message = name.value.includes('@') ? 'ユーザー名に @ は含められません' : ''
    inputValidity(name, message, false)
  },
  unmount = $un([$on(name, 'input', check), drop])

label('ユーザー名')
inputRequired(name)
```

- `inputRequired(input)` で必須設定を行います。カスタム形式が設定されていない通常のテキストボックスでは、空白だけの入力もブロックされます。パスワードでは、ユーザーが入力したスペースは保持されます。
- `inputValidity(input, message, show?)` は、ネイティブのバリデーションを即座に更新し、現在表示されているメッセージを返します。入力中は `false` を渡して表示を遅延させ、ファイルの選択ミスなどすぐにメッセージを表示する必要がある場合は `true` を渡します。言語を切り替える際は、3番目の引数を省略して表示状態を維持してください。空の文字列を渡すとカスタムエラーはクリアされますが、ネイティブの必須チェックや形式チェックは引き続き有効です。
- `Input` はメッセージを自動的にバインドします。独立したネイティブコントロールについては、マウント後に `const unbind = inputFeedback(input)` を呼び出すことができます（例：アバター用のファイルセレクター）。削除前に `unbind()` を呼び出してください。
- 複数のフィールドの結果によって決まるメッセージは、`errorBox('EditError')` でフォームレベルのメッセージノードを作成できます。フォームは失敗時にこのノードにメッセージを書き込み、再入力や再試行時にクリアします。ネットワークエラーや保存失敗は、フィールドのネイティブな有効性を変更しません。
