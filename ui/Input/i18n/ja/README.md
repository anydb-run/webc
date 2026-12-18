# 浮動ラベルの液体ガラス風入力ボックス

純粋な CSS のみで実装した浮動ラベル入力ボックスです。未入力の状態ではラベルが中央に配置されプレースホルダーとして表示され、フォーカスされた場合や内容が入力されている場合はスムーズに縮小・上方へ移動して上部ラベルになります。また、軽量なマウント関数もエクスポートするため、言語を切り替える際に、入力内容やフォーカスを失うことなくラベルとヒントをその場で更新できます。

## 使用例

```js
const [in_email, setEmail, un_email] = Input(form, '', 'email'),
  [in_pass, setPass, un_pass] = Input(form, '', 'password'),
  [in_url, setUrl, un_url] = Input(form, DEFAULT_URL, 'url', 'Sm Mono'),
  un_t = $i18n((email, pass, pass_hint, verify_url) => {
    setEmail(email)
    setPass(pass, pass_hint(8))
    setUrl(verify_url)
  })
```

静的 HTML ページでも、以下のような構造を直接記述することで純粋な CSS スタイルを再利用できます：

```html
<label class="Input">
  <input type="email" placeholder=" ">
  <span>Email</span>
</label>
```

## インターフェースとパラメータ

- `Input(dom, val = '', type = 'text', cls = '')`：`dom` に `<label class="Input">` をマウントし、`[ipt, set, unmount]` を返します
- `ipt`：ネイティブの `<input>` 要素です。`.value` を直接読み書きしたり、`.disabled = true` を設定したりできます
- `set(label, hint?)`：浮動ラベルのテキストをその場で更新します。`hint` が渡された場合は、フォーカス時のサブヒントも同時に更新されます（渡されないか空値の場合は、CSS の状態遷移を促すために自動的に `' '` が保持されます）
- `unmount()`：ノードをアンマウントし、クリーンアップします

## スタイルクラスと状態の説明

- `.Input`：デフォルトで高さ `52px` の液体ガラス風浮動入力ボックスです。RTL ロジックによる配置と、ホバー・フォーカス時の光輪をサポートします
- `.Input.Sm`：コンパクトな高さ `42px`、角丸 `10px` のスタイルです。ツールバーやフォームの複合行に適しています
- `.Input.Mono`：入力内容が等幅フォント `--font-mono` に切り替わります。ラベルは通常のサンセリフフォントのままです
- `.Input.Err`：エラー検証状態です。境界線、フォーカス光輪、カーソル、浮動ラベルがすべて警告用の赤色に切り替わります
- `input:disabled`：無効状態が自動的に適用され、半透明のグレーの背景と無効カーソルが表示されます
