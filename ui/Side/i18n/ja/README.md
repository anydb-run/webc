# Side サイドドロワーパネル

ガラスモーフィズムのスライドアウト式サイドドロワーコンポーネントで、`ui/Scroll` 仮想スクロール、マスクで閉じる、Esc キーショートカット、モバイル端末のスワイプジェスチャーで閉じる機能を内蔵。

## 接続の要点

ホストと `render(body, close)` を渡してドロワーを作成し、`open()` を呼び出して表示します。`close()` はドロワーを非表示にしますが内容は保持され、オプションの `onClose()` がそれに続いて実行されます。永続的に削除する場合は `unmount()` を呼び出し、コンテンツのレンダリング関数が返すクリーンアップロジックも併せて実行します。

## 使い方

```js
import Side from '@webc.site/ui/Side.js'

const side = Side(document.body, (body, close) => {
  const item = document.createElement('div')
  item.textContent = 'ドロワー内容'
  item.onclick = close
  body.append(item)
})

side.open()
```

## パラメータ

- `dom`：ドロワーノードをマウントする親コンテナ
- `render(body, close)`：内容のレンダリングコールバック。クリーンアップ関数を返すことも可能
- `side`：スライド方向。`'left'`（デフォルト）、`'right'`、`'top'`、`'bottom'` から選択
- `onClose`：閉じた際にトリガーされるコールバック

`{ open, close, toggle, isOpen, body, sync, unmount }` を返す。
