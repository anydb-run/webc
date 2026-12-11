# Side サイドドロワーパネル

ガラスモーフィズムのスライドアウト式サイドドロワーコンポーネントで、`ui/Scroll` 仮想スクロール、マスクで閉じる、Esc キーショートカット、モバイル端末のスワイプジェスチャーで閉じる機能を内蔵。

## 使い方

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, 'left', (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ドロワー内容'
  item.onclick = close
  body.append(item)
})

side.open()
```

## パラメータ

- `dom`：ドロワーノードをマウントする親コンテナ
- `side`：スライド方向。`'left'`（デフォルト）、`'right'`、`'top'`、`'bottom'` から選択
- `render(body, close)`：内容のレンダリングコールバック。クリーンアップ関数を返すことも可能
- `onClose`：閉じた際にトリガーされるコールバック

`{ open, close, toggle, isOpen, body, sync, unmount }` を返す。
