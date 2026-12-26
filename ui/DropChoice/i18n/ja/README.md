# 矢印付きシングル選択ドロップダウンメニュー

`webc add DropChoice` を実行します。固定されたタイトルの横で1つのモードを切り替える場合に適しています。現在選択中の項目は青い文字と左側のSVG矢印で表示され、再度展開した際にはフォーカスがその項目に置かれます。

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('スマホログイン', ['パスワードログイン', 'SMSログイン'], 0)
```

- `DropChoice(dom, pick_li, cls?)` は、オプションのコールバックを順に受け取ります。トリガーボタンのデフォルトスタイルは `BtnIco` です。
- `init(title, label_li, index?)` は、スクリーンリーダー用の名称、オプションのテキスト、0から始まる選択インデックスを設定します。初回起動時はデフォルトで最初の項目が選択されます。言語を切り替える際にインデックスを省略すると、選択状態が保持されます。
- 選択後、メニューは閉じられ、対応するコールバックが呼び出されます。上下の方向キーでフォーカスを移動でき、Escキーでキャンセルできます。`unmount()` でボタン、パネル、およびリスナーを削除します。
- 一回限りの操作には [DropMenu](https://webc.site/zh/ui/DropMenu) を、アイコンのグリッドには [DropGrid](https://webc.site/zh/ui/DropGrid) を使用します。
