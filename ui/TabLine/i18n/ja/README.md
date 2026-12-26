# 短いアンダースコアのタブバー

`webc add TabLine` を実行します。同じエリア内で複数のビューを切り替えるのに適しています。例えば「最近読んだ」や「お気に入り」など。現在のタブは濃い色の文字と短いアンダースコアで示します。独自のコンテンツパネルを備えるか、選択を保存する必要がある場合は [Tab](https://webc.site/zh/ui/Tab) を使用してください。

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('閲覧履歴', ['最近読んだ', 'お気に入り'])
```

- `TabLine(dom, value_li, active_val, onChange)` はタブを順にアタッチします。値は数値または文字列を指定できます。ページ側で初期コンテンツをレンダリングしてください。
- `init(title, label_li)` でタブバーのアクセシビリティ名と各項目のテキストを一度に設定します。言語を切り替える際に再度呼び出しても、選択項目とフォーカスは保持されます。
- クリックまたは左右の方向キーでタブを切り替え、`Home` と `End` で先頭・末尾に移動します。選択値が変更されると `onChange(value, keyboard)` が呼び出されますが、戻り値は不要です。`keyboard` は方向キーまたは先頭/末尾キーによる切り替えを示し、フォームを再構築した後にフォーカスを復元する場合に適しています。
- `setVal('saved')` で手動で切り替え、`setVal('saved', false)` で選択状態のみを同期します。ページを離れる際は `unmount()` を呼び出してください。

[Auth](https://webc.site/zh/ui/Auth) は本コンポーネントと [DropChoice](https://webc.site/zh/ui/DropChoice) を組み合わせたものです。パスワードログインとSMSログインで同じタブを共有し、ドロップダウンメニューで現在の認証方法を示します。
