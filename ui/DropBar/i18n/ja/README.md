# 適応型アイコンボタンバー

`webc add DropBar` を実行します。ボタンバーは円形のアイコンを横一列に順番に表示します。スペースが不足すると、最後の位置に三角ボタンが表示され、クリックすると [DropGrid](https://webc.site/zh/ui/DropGrid) が展開されます。コンテナが広くなると、追加のボタンが再び行内に表示されます。

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('その他のログイン方法', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)` は、コンテナ、`[コールバック, アイコンクラス名]` のリスト、およびオプションのボタンバーのスタイルクラスを受け取ります。アイコンのスタイル（例: `.Google > .Ico`）は、行内とパネルの両方に適用されます。
- `init(title, label_li, aria_li?)` は、展開ボタンのスクリーンリーダー用名称、パネルのテキスト、およびオプションの行内ボタン用スクリーンリーダー用テキストを設定します。第3引数を省略した場合、パネルのテキストが再利用されます。
- `unmount()` は、サイズ変更の監視を解除し、ポップアップを閉じ、ボタンを削除します。
