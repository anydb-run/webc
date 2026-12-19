# 優先度と操作メニュー付きのリスト

優先度が高い順に表示し、同じ優先度の場合は元の順序を維持します。現在のアカウントや主要な連絡先を最上行に表示するのに適しています。元のリストは変更されません。

```js
const unmount = ManageList(
  dom,
  [['Mira', 2], ['Kai', 1]],
  ([, state]) => state,
  ([name], { row, menu }) => {
    const label = $span(),
      init = menu([[() => select(name)]])
    $txt(label, name)
    $add(row, label)
    init(name, ['選択'])
  }
)
```

`render(item, { row, tools, menu, un_li })` は各データに対して1回実行されます。本体は `row` に、アバターや追加ボタンは `tools` に割り当てます。ツールエリアが空の場合は自動的に省略されます。

`menu([[pick, iconClass?], ...])` は [DropMenu](https://webc.site/zh/ui/DropMenu) を使用し、選択後に `pick(trigger)` を呼び出します。返される `init(title, label_li)` でテキストをその場で更新できます。追加のリスナーや子コンポーネントのクリーンアップ関数を `un_li` に追加し、ページを離れる際に `unmount()` を呼び出します。

## パラメータとエクスポート

`ManageList(dom, item_li, priority, render)` はアンマウント関数を返します。

- `dom` はマウントコンテナ、`item_li` は元のデータ配列、`priority(item)` は数値の優先度を返し、高い順に安定ソートが行われます。元の配列は変更されません。
- `render(item, context)` は各データの内容を作成し、`context` には `row`、`tools`、`menu`、`un_li` が含まれます。`row` はメイン行のノード、`tools` はツールエリアのノード、`un_li` はリスナーや子コンポーネントのクリーンアップ関数を収集します。
- `menu(action_li)` は操作メニューを作成し、`action_li` の各要素は `[pick, iconClass?]` 形式です。DropMenu の初期化関数 `init(title, label_li)` を返します。
