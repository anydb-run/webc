# 自動配置のアイコンメニュー

`webc add DropGrid` を実行します。円形の三角ボタンでアイコンパネルを展開し、ツールバーやログインポップアップに適しています。パネルはコンテナの幅、ビューポートの余白、最長のラベルに基づいて行と列の数を決定し、最終行は中央揃えになります。高さが不足する場合はスクロール可能です。

```js
import DropGrid from './ui/DropGrid/_.js'

const [init, unmount] = DropGrid(row, [
  [copy, 'CopyIcon'],
  [share, 'ShareIcon']
])
init('その他の操作', ['コピー', '共有'])
```

- `DropGrid(dom, item_li, cls?)` は `dom` の幅を使ってアイコンを配置します。`cls` はトリガーボタンのスタイルで、デフォルトは `BtnC` です。
- 各項目は `[コールバック, アイコンクラス名]` の形式で、`.CopyIcon > .Ico` を通じてアイコンを設定します。`init(title, label_li)` はボタンのスクリーンリーダー用名称とオプションのテキストを同期更新し、すでに展開されているパネルも再測定されます。
- 方向キーで行をまたいで移動または左右に移動できます。Enter キーで実行、Esc キーで折りたたんでフォーカスをボタンに戻します。このコンポーネントは [DropMenu](https://webc.site/zh/ui/DropMenu) の配置と閉じるロジックを再利用しています。削除前には `unmount()` を呼び出してください。
- 外部で一部のボタンを直接表示する必要がある場合は、[DropBar](https://webc.site/zh/ui/DropBar) を使用してください。
