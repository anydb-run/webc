# タブ切替コンポーネント（シームレスな内角と永続化に対応）

クロスプラットフォーム対応のタブバーコンポーネント。純粋なナビゲーション切り替え、カスタムタブレンダリング、コンテンツパネル付きのシームレスな内角タブビューに対応します。

短いアンダーバーのタブバーのみが必要な場合は、[TabLine](https://webc.site/zh/ui/TabLine) を使用してください。両者は選択状態とキーボード操作を共有します。左右の方向キーでループ切り替え、`Home` と `End` で先頭と末尾に移動します。

## 導入のポイント

各項目には少なくとも値とラベルを提供してください。カスタムコンテンツが必要な場合にのみ、`renderPanel(panel)` と `labelRender(button)` を渡します。`setVal(value)` は値が変更された際にデフォルトで `onChange(value)` をトリガーします。UI のみ同期したい場合は `setVal(value, false)` を使用してください。アンマウント時は `unmount()` を呼び出します。

## 使用例

```js
const [setVal, setLabels, unmount] = Tab(
  container,
  [
    ['bun', 'bun', (panel) => $txt(panel, 'bun x @webc.site/cli add Copy')],
    ['npx', 'npx', (panel) => $txt(panel, 'npx @webc.site/cli add Copy')]
  ],
  'bun',
  (val) => console.log('tab:', val),
  'my_pm_tab'
)
```

## パラメータと戻り値

- ホストノードにアタッチする
- `item_li`：タブ設定配列 `[[val, label, renderPanel?, labelRender?], ...]`、`label` は固定の文字列、`labelRender(btn)` はボタン内にカスタムコンテンツをマウントするために使用します
- active_val：デフォルトで選択される項目の値
- `onChange(val)`：選択項目変更時のコールバック
- `store_key`：任意の `localStorage` 永続化キー名
- 6番目のパラメータ `lazy` のデフォルト値は `false` です。`true` を渡すと、各パネルは初めて選択されたときにのみ `renderPanel` が実行され、切り替えてから戻った際に既に入力された内容が保持されます。非同期読み込みが必要な場合、パネルのコールバックから直接 [lazyMount](../lazyMount/) のクリーンアップ関数を返すことができます。
- `[setVal, setLabels, unmount]` を返します：アクティブに切り替える関数、位置指定でタブテキストを更新する関数 `setLabels([label, ...])`、およびクリーンアップ関数
