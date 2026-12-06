# @webc.site/web

ブラウザネイティブ DOM の最小限の操作プリミティブライブラリ。仮想 DOM や実行時テンプレート解析のオーバーヘッドはありません。

すべてのインターフェースは、[Lynx](https://lynxjs.org/) のビルドモードで、[@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild) により等価な [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx) ノードプリミティブへ自動的にマッピングできます。

## 使用方法

デモは [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/web/examples/basic.js) から引用しています：

```js
import { $add, $btn, $div, $on, $style, $toggle, $txt } from '@webc.site/web'
import { clipWrite } from '@webc.site/web/clip.js'

const TEXT = 'https://webc.site'

// クリックでコピーする動作付きのステータスバーをマウントし、アンマウント関数を返す
const mount = (dom) => {
  const root = $div('Copy'),
    btn = $btn('Btn'),
    status = $div('Status')

  $txt(btn, 'Copy URL')
  $txt(status, 'Idle')
  $style(root, { display: 'flex', gap: '8px' })
  $add(root, btn, status)
  $add(dom, root)

  const unTap = $on(btn, 'tap', async () => {
    await clipWrite(TEXT)
    $toggle(root, 'Done', true)
    $txt(status, 'Copied')
  })

  return () => {
    unTap()
    $rm(dom, root)
  }
}

export default mount
```

## インターフェース

### ノード作成

以下の関数は対応するタグ要素を作成し、空でない `cls` が渡された場合は `className` を設定します：

- `$new(tag, cls)`：任意のタグ名で要素を作成します
- `$div(cls)`、`$b(cls)`、`$span(cls)`、`$a(cls)`、`$img(cls)`：よく使われるセマンティックノードを作成します
- `$btn(cls)`：`type="button"` のネイティブボタンノードを作成（キーボードの Enter/Space、フォーカス、アクセシビリティ対応を内蔵）
- `$scroll(cls)`：スクロールコンテナ要素を作成します
- `$root()`：`document.body` を返します

### ノード操作

- `$txt(el, text)`：`textContent` を設定し、`null` または `undefined` が渡された場合は空文字列にします
- `$cls(el, cls)`：要素の `className` を上書きします
- `$toggle(el, cls, on)`：`classList.toggle` に基づき、他のクラス名を上書きせずに単一のクラス名を必要に応じて追加・削除（結果をブール値として返す）
- `$attr(el, key, val)`：属性値を書き込みます。`val` が `true` の場合は空の属性を書き込み、`false`、`null` または `undefined` の場合は属性を削除します
- `$style(el, style_obj)`：インラインスタイル文字列、またはスタイルオブジェクトの直接マージに対応します
- `$add(parent, ...child_li)`：子ノードを末尾に一括追加します
- `$ins(parent, child, ref)`：`ref` ノードの前に子ノードを挿入します（`ref` が省略された場合は末尾に追加）
- `$rm(parent, child)`：`child.remove()` を優先的に呼び出し、ノードをべき等的に削除（非対応時は `parent.removeChild` にフォールバック）

### イベントリスニング

- `$on(el, evt, fn, opt)`：イベントリスナーをバインドし、アンバインド関数を返す；`tap` は `click` に自動マッピングされ、`scroll`/`wheel`/`touchstart`/`touchmove` にはデフォルトで `{ passive: true }` が適用される
- `$esc(fn)`：`document.body` で `keyup` の `Escape` キーをリッスンします。現在のフォーカスが `INPUT` または `TEXTAREA` 内にある場合は先にフォーカスを外し、そうでない場合は `fn()` を実行し、アンバインド関数を返します

### css と cssLoad

`@webc.site/web/css.js` からインポートします。独立したバンドル時およびオンライン URL からインポートするコンポーネントが、重複排除済みのスタイルを自動的にマウントするために用います：

- `css(txt, root = document)`：テキスト内容に基づいて `root` 内の重複を排除し、優先的に `CSSStyleSheet` と `adoptedStyleSheets` を介して注入します。サポートされていない場合は `<style>` ノードへの書き込みにフォールバックします
- `cssLoad(url, doc = document)`：正規化された URL に基づいて重複を排除し、`document.head` に `<link rel="stylesheet">` を追加します

### clipWrite

`@webc.site/web/clip.js` からインポートし、ブラウザの `navigator.clipboard.writeText(text)` を呼び出してテキストを書き込みます。

### scrollBind

`@webc.site/web/scroll.js` からインポートします：

- `scrollBind(root, view, inner, bar, si, is_h = false)`：`view` と `inner` に、ホバー・ドラッグ可能な仮想スクロールバー `bar` / スライダー `si` をバインドします。`ResizeObserver` とマイクロタスクによってサイズを自動的に同期し、制御用タプル `[sync, unmount]` を返します。
