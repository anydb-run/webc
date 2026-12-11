# 液态玻璃下拉选择器

純関数でカスタマイズしたフロストガラスの浮遊ドロップダウン選択コントロールで、実行時のオプションテキストの動的更新、キーボード矢印キーによる切替、外部クリックでの閉じに対応。

## 使用例

```js
const { setVal, getVal, setOpts, unmount } = Select(
  host,
  ['bun', 'npx', 'deno'],
  'bun',
  (val) => console.log(val)
)
```

## パラメータと戻り値

- `dom`：ホストノードをマウント
- `opt_li`：オプションリスト。文字列配列または `[value, label]` の2次元配列に対応
- `val`：デフォルト選択値
- `onChange(val)`：オプション変更時のコールバック
- `{ setVal, getVal, setOpts, unmount }` を返す：値の設定、値の取得、オプションの動的更新、アンマウントおよびクリーンアップ関数
