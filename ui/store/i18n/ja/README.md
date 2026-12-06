# ローカル永続化キーバリューの読み書き

ブラウザの `localStorage` 文字列読み書きを安全にカプセル化。SSR やストレージ権限のない環境にも対応。

## 使用例

```js
import { storeRead, storeWrite } from './ui/store/_.js'

const cur = storeRead('webc_pm')
storeWrite('webc_pm', 'bun')
```

## エクスポート API

- `storeRead(key)`：文字列キーバリューを読み取り、ストレージ環境がない場合や値が空の場合は空文字列を返します
- `storeWrite(key, val)`：文字列キーバリューを書き込み、`key` が空の場合や環境がサポートしていない場合はサイレントにスキップします
