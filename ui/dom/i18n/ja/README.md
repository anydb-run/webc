# ミニマルなネイティブWeb DOMプリミティブライブラリ

サードパーティ依存ゼロのブラウザネイティブDOM操作、イベントバインディング、冪等なクリーンアップのツールセット。手書きのボイラープレートコードを置き換え、ヘッドレスDOMテストにも対応。

## 接続の要点

ノードを作成した後、`$on` を用いて各イベントのアンバインド関数を保存します。`$un(un_li, onDone)` でそれらを 1 つのアンロード関数にまとめ、実行時に逆順で解放してから `onDone` を呼び出します。ローカルビューを置き換える場合、`$unClear(un_li)` は現在のリストのみをクリアし、その後も引き続き収集できます。

## 使用例

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, '確定')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## エクスポートインターフェース

- ノード作成：`$new(tag, cls)`、`$svg(tag)`、`$div(cls)`、`$b(cls)`、`$btn(cls)`（`type="button"` を自動設定）、`$span(cls)`、`$a(cls)`、`$img(cls)`、`$scroll(cls)`
- ノードの読み書き：`$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- ツリー操作：`$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- イベントとクリーンアップ：`$on(el, evt, fn, opt)`（`tap -> click` マッピングとパッシブスクロールリスナーに対応）、`$hub(target, evt, fn)`（`WeakMap + Set` に基づき、ターゲットのイベントごとに単一のネイティブリスナーを共有し、ゼロになると自動的に解除）、`$esc(fn)`、`un = $un(un_li, onDone)`
- `$unRoot(root, un_li = [])` は、繰り返し呼び出し可能なアンロード関数を返します。最初のアンロード時にまずクリーンアップ関数を逆順で実行し、次にルートノードを削除します。
- `$trimChildren(el, count)` は、先頭の `count` 個の子要素を保持し、余分な末尾の要素を削除します。リスト更新後、既存のノードを再利用できます。
- `$onEsc(el, close, enabled?)` は、Esc キーが離されたときにバブリングを阻止して `close()` を呼び出します。入力メソッドによる組字中は無視します。判定関数を渡した場合、`enabled()` が true のときのみ処理し、それ以外の場合は外側が引き続き応答できるようにします。アンバインド関数を返します。
- `dom/resize.js` から `resizeBind` をデフォルトインポートします。`resizeBind(resize, ...el_li)` は、同じ `ResizeObserver` で複数のノードを監視し、監視を解除する関数を返します。
- `dom/resize.js` から `watchLayout` を名前付きインポート。`watchLayout(onChange, ...el_li)` は要素のサイズ変化と `document.fonts` の読み込み完了イベントを同時に監視し、冪等なクリーンアップ関数を返す。
- `dom/detach.js` から `onDetach` と `onLeave` を具名インポート。`onDetach(el, onRemove)` は共有ラージロード `MutationObserver` を通じて、マウント済みノードがドキュメントから切り離されたときに一度だけコールバック；`onLeave(el, onRemove)` はノードのアンマウントと非 BFCache ページの `pagehide` を統合し、一度だけ発火することを保証。

## スクロール、待機、および階層的クローズ

- `dom/point.js` から `pointOn` をデフォルトインポートする。`pointOn(document, fn)` はページ全体でのポインター移動を購読する。`document` の代わりに要素を渡すことで、その要素および子ノード上の移動のみを受信できる。ページ全体で同一の入力ソースを共有する。生のポインター更新がサポートされている環境では一回のみリスナーを登録し、それ以外の環境では共有レイヤーがマウス入力とタッチ入力を統一的に変換する。コールバックは同一の座標、ポインター ID、タイプ、対象要素を読み取る。呼び出しが返す関数は購読を解除し、最後の購読者が外れた時点でリスナーを解除する。
- `$lang(el)` は自身または最寄りの祖先要素の言語タグを読み取ります。宣言がない場合やタグが空の場合は `undefined` を返し、トークナイザーに渡す用途に適しています。
- `$pointX(rect, event, width = 1)` および `$pointY(rect, event, height = 1)` は測定済みの矩形を直接使用し、それぞれ横方向または縦方向の座標のみを返します。レイアウトの再読み込みは行いません。
- `$point(el, event, width = 1, height = 1)` は、ポインターの位置を要素内の `[x, y]` に変換します。デフォルトでは相対位置を返しますが、元の画像の幅と高さを渡すと画像座標が得られます。小数や範囲外の値も保持するため、ドラッグ時の連続計算に適しています。
- `$motionReduce()` は、システムの「アニメーション効果を減らす」設定を反映したメディアクエリオブジェクトを返します。`.matches` を読み取って現在の設定を取得し、`change` をリッスンして変化に応答します。環境に `matchMedia` が存在しない場合は `undefined` を返します。
- `$reveal(view, item, block = 'nearest')` は、指定された縦方向のコンテナのみをスクロールし、現在の選択肢を可視領域に表示します。`'center'` を渡すと選択肢を中央に配置できます。メニュー、検索結果、ドロップダウンリストに適しています。
- `$busy(el, active)` は `aria-busy` を設定または削除します。`$loadBox(host, target?)` は、ホスト内に [Load](https://webc.site/zh/ui/Load) の待機アニメーションを追加し、プレースホルダーノードを返します。デフォルトではプレースホルダーノードをビジー状態としてマークしますが、`target` を渡すとそのコンテナをマークするように変更します。読み込み完了時にプレースホルダーノードを削除し、`$busy(target, false)` で外側コンテナの状態をクリアします。
- `$loadWait(task, signal)` は、ポップアップモジュールを待機中にフローティングの `Load` を表示し、元のタスクの結果を返します。使用前に `../Load/_.js` をインポートしてください。タスクが終了するかキャンセルシグナルを受信するとアニメーションを削除します。動的インポートは引き続き完了しますが、マウント前に `signal.aborted` を確認してください。
- `dom/layer.js` から `layerBind` をデフォルトインポートします。オーバーレイが открыれたときに `layerBind(mask, close)` を呼び出し、クローズまたはアンロード時に返されたクリーンアップ関数を実行します。[Box](https://webc.site/zh/ui/Box) と [Side](https://webc.site/zh/ui/Side) はクローズの順序を共有し、Esc キーは毎回最後に開かれたオーバーレイのみを処理します。`close` を省略するとそのレイヤーがロックされ、下層が誤って閉じられるのを防ぎます。
