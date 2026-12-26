# モーダルポップアップ（オーバーレイ、閉じるボタン、Esc キーでの閉じに対応）

ポップアップは中央に表示され、カードの内容をカスタマイズできます。カード下部の円形クローズボタンまたはオーバーレイをクリックすると閉じます。複数のポップアップが重ね合わさっている場合、`Esc` キーでは最も上層のもののみが閉じます。

## 埋め込みカード

`boxCard(cls?)` を呼び出して、ポップアップと外観を共有するカードを作成します。`$add(dom, card)` でページに挿入し、内容は呼び出し元がマウントします。埋め込みカードにはオーバーレイ、クローズボタン、キーボードリスナーはなく、フォームプレビューに適しています。

## 紐付け済みポップアップ

- [Confirm](https://webc.site/zh/ui/Confirm) は `await Confirm(タイトル, 説明)` でユーザーの確認を待ちます。
- [BoxMd](https://webc.site/zh/ui/BoxMd) は `await BoxMd(url)` で Markdown ドキュメントを表示します。
- [Auth](https://webc.site/zh/ui/Auth) はアカウント管理を初期化し、必要に応じてログイン方式を登録した後、`await authOpen()` を直接呼び出します。
- [Captcha](https://webc.site/zh/ui/Captcha) は `const [, open] = init(load, submit)` を使用し、その後 `await open()` を呼び出します。
- [I18n](https://webc.site/zh/ui/I18n) と [Search](https://webc.site/zh/ui/Search) はそれぞれ `i18nOpen` と `searchOpen` を提供し、呼び出し後、手動クローズ関数を返します。

## ユーザー操作を待つ

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = '確認'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)` で `done()` を呼び出すと承認を意味し、`true` を返します。オーバーレイ、クローズボタン、Esc、または中止信号の場合はいずれも `false` を返します。クローズ時はまずコンテンツをアンマウントして元のフォーカスを復元し、その後待機を終了します。

## ポップアップと結果の管理

- `boxDialog(render, cls, dom?)` は `[result, close]` を返します。`done(value)` を呼び出すと完了し業務結果を返し、`close()` でクローズすると `await result` は `false` を得ます。
- `boxScope(dialog)` は `[open, dismiss]` を返します。`await open(...args)` で結果を待ちます。所属ページがアンマウントされる際に `dismiss()` を呼び出すと、そのページで開いたポップアップのみが閉じられ、送信済みの業務操作は継続して実行されます。

## クローズを自分で制御する

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, 'ヒント内容')
  $add(card, title)
  return () => {}
})
```

## パラメータ説明

- デフォルトエクスポートの `Box(render, dom?, cls?, onClose?, closable?)` は手動クローズ関数 `close()` を返します。
- `render(card, boxClose)`：ポップアップ内容をマウントし、クリーンアップ用クロージャを返せる
- `dom`：マウント先コンテナ。デフォルトは `$root()` を使用
- `cls`：ルートノード `.Box` に付与する追加クラス名（例：`Wide` でワイドポップアップ）
- `onClose`：ポップアップ閉じ後の通知コールバック
- `closable`：オーバーレイ、クローズボタン、および `Esc` キーによるクローズを許可するかどうか。デフォルトは `true`
