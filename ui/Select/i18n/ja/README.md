# 液态玻璃下拉选择器

純関数でカスタマイズしたフロストガラスの浮遊ドロップダウン選択コントロールで、実行時のオプションテキストの動的更新、キーボード矢印キーによる切替、外部クリックでの閉じに対応。

## 接続の要点

`[value, label, meta?]` で1項目を表す。ユーザーが選択すると `onChange(value)` がトリガーされる。`setVal(value)` を呼び出すとデフォルトでサイレント更新されるが、同期通知が必要な場合は `setVal(value, true)` を渡す。`init(opt_li, val?)` はオプションと選択値を同期更新し、値を省略した場合は依然有効な選択を保持し、それ以外の場合は先頭項目を選択する。アンマウント時に `unmount()` を呼び出す。

## 使用例

```js
const { init, setVal, getVal, unmount } = Select(host, onChange)
init([
  ['bun', 'bun'],
  ['npx', 'npx'],
  ['deno', 'deno']
], 'bun')
```

## パラメータと戻り値

- `dom`：ホストノードをマウント
- `opt_li`：オプションのタプルリスト `[[value, label, meta?], ...]`。`meta` は右側に配置される弱めの補助テキスト（例：章数）で、等幅数字を使用
- `val`：デフォルト選択値
- オプションノードには `data-val`（値）、`.OptTxt`（テキスト）、および任意の `.OptMeta`（補助テキスト）が設定されており、クローン後に DOM 基準で再ハイドレーションしやすい
- `onChange(val)`：オプション変更時のコールバック
- `Select(dom, onChange?)` は `{ init, setVal, getVal, unmount }` を返す。`getVal()` は現在の値を読み取り、`init` は `onChange` をトリガーしない。
