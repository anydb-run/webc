# タブ切り替えコンポーネント（オプションパネルとローカル永続化に対応）

クロスプラットフォーム対応のタブバーコンポーネント。純粋なナビゲーションタブの切り替えと、コンテンツパネル付きのタブビューに対応しています。

## 使用例

```js
import Tab from './Tab/_.js'
import { $txt } from '@webc.site/web'

const [setVal, unmount] = Tab(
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
- 返却値 `[setVal, unmount]`：アクティブに切り替える関数とクリーンアップ関数
