# 軽量ネイティブプルダウンセレクター

透過性のネイティブ `select` にニュートラルなガラス質感のラベルを重ねた軽量プルダウンコントロール。デスクトップとモバイルのネイティブなポップアップ体験を両立します。

## 使用例

```js
const [setVal, getVal, unmount] = Select(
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
- 戻り値 `[setVal, getVal, unmount]`：値の設定、取得、アンマウント時のクリーンアップ関数
