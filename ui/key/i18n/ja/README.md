# キーボード入力状態の判定とアクセシビリティのトリガー

編集可能な入力要素の判定と、Enter / Space キーによるアクティベーションのバインドを提供し、カスタムボタンやグローバルショートカットキーで使用できるようにする。

## 使用例

```js
import { isEditable, onKeyTap } from './ui/key/_.js'

if (!isEditable(e.target)) openSearch()
const un = onKeyTap(btn_el, () => handleClick())
```

## エクスポートインターフェース

- `isEditable(el)`：ノードが `INPUT`、`TEXTAREA`、`SELECT` または編集可能な領域であるかを判定
- `onKeyTap(el, fn)`：ネイティブでないボタンノードに `Enter` と `Space` キーのトリガーをバインドし、アンバインド関数を返す
