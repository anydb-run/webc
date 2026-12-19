# シームレスなすりガラス風カードとリスト

半透明のガラス質感を持つリンク/操作カードと適応型グリッドリスト。ホバー時に右側に細い矢印が現れ、アクティブ時のハイライトにも対応します。

## 接続の要点

`Card(dom)` を呼び出してマウントし、`init(item_li, index?)` で通常リンクを表示する際は、ブラウザが遷移を担当します。`onPick(item, index)` を渡すと、クリック時にまず選択項目が切り替わり、元の項目とインデックスがコールバックに渡されて、アプリケーションがナビゲーションを処理します。`setActive(-1)` でハイライトを解除し、ページを離れる際には `unmount()` を呼び出してください。

## 使用例

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'ワンクリックでコンポーネントをコピー', '/Copy']], 0)
```

## パラメータとエクスポート

- `Card(dom, onPick?)` は `[init, setActive, unmount]` を返します。各項目は `[name, brief, href?]` の形式です。`init` でインデックスが省略された場合、有効な選択位置が保持されます。
- 名前付きエクスポート `cardOne(dom, name, brief, href, onTap)`：単一のカードをマウントし、`unmount()` を返します。
