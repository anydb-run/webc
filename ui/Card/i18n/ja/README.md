# シームレスなすりガラス風カードとリスト

半透明のガラス質感を持つリンク/操作カードと適応型グリッドリスト。ホバー時に右側に細い矢印が現れ、アクティブ時のハイライトにも対応します。

## 使用例

```js
const [setList, unmount] = Card(
  host,
  [['Copy', 'ワンクリックでコンポーネントをコピー', '/Copy']],
  ([name]) => console.log(name)
)
```

## パラメータとエクスポート

- デフォルトエクスポート `Card(dom, item_li, onPick)`：カードグリッドをマウントします。各項目は `[name, brief, href?]` 形式で、`[setList, unmount, setActive]` を返します。
- 名前付きエクスポート `cardOne(dom, name, brief, href, onTap)`：単一のカードをマウントし、`unmount()` を返します。
