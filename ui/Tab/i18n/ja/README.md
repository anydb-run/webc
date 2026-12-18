# タブ切替コンポーネント（シームレスな内角と永続化に対応）

クロスプラットフォーム対応のタブバーコンポーネント。純粋なナビゲーション切り替え、カスタムタブレンダリング、コンテンツパネル付きのシームレスな内角タブビューに対応します。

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
- `[setVal, setLabels, unmount]` を返します：アクティブに切り替える関数、位置指定でタブテキストを更新する関数 `setLabels([label, ...])`、およびクリーンアップ関数
