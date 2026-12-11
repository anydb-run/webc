# タブ切替コンポーネント（シームレスな内角と永続化に対応）

クロスプラットフォーム対応のタブバーコンポーネントで、純粋なナビゲーション切替、関数型の動的タブ、コンテンツパネル付きのシームレスな内角タブビューに対応。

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
- `item_li`：タグ設定配列 `[[val, label, renderPanel?], ...]`。`label` は文字列または関数をサポートします。
- active_val：デフォルトで選択される項目の値
- `onChange(val)`：選択項目変更時のコールバック
- `store_key`：任意の `localStorage` 永続化キー名
- `[setVal, setLabels, unmount]` を返す：アクティブな切り替え関数、ラベルテキストのインプレース更新関数、およびクリーンアップ関数
