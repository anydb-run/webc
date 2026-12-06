# @webc.site/lynx

React を用いない [Lynx](https://lynxjs.org/) 下層 Element PAPI のラップと、2スレッド i18n ブリッジライブラリ。

[@webc.site/web](https://www.npmjs.com/package/@webc.site/web) とシグネチャが一致するノードプリミティブを提供し、同一のコンポーネントコードをフレームワークランタイム層を介さずに `main.lynx.bundle` に直接コンパイルできます。

## 使い方

デモは [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js) より：

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// クロスプラットフォームのカウンタービューを Lynx ページのルートノードにマウント
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

メインスレッドとバックグラウンドスレッドの起動時に、それぞれ `mtsI18nBind`、`btsI18nBind`、`eventDispatch` を接続してレンダリングとオンデマンド取得を完了します：

```js
globalThis.__webcEvent = eventDispatch
```

## インターフェース

### ノードとイベントのプリミティブ

デフォルトエントリは Web 側とシグネチャが一致するプリミティブのセットをエクスポートします：

- ノード作成：`$new`、`$div`、`$b`、`$btn`、`$span`、`$a`（`__CreateView` / `__CreateText` / `__CreateElement` にマッピング）、`$img`（`__CreateImage`）、`$scroll`（`__CreateScrollView`）および `$root()`
- ノード更新：`$txt(el, text)`（内部で `WeakMap` により `__CreateText` と `__CreateRawText` を管理し、マイクロタスクの更新に統合）、`$cls`、`$toggle(el, cls, on)`（`WeakMap<Set>` に基づきクラス名をインクリメンタルに追加・削除し `__SetClasses` と同期、ブール値を返す）、`$attr`、`$style`、`$add`、`$ins`、`$rm`
- イベント機構：`$on(el, evt, fn)` はトークンとコールバックセットを基に `__AddEvent` を複数路复用（`click` を `tap` にマッピング）；`eventDispatch(token, evt_data)` はグローバルエントリから転送して登録済みコールバックをトリガーします
- プレースホルダ互換：`$esc()` は何もしないアンバインド関数を返し、ビジネスロジックから無条件に呼び出せます

### ページライフサイクルとフラッシュ

`@webc.site/lynx/page.js` からインポート：

- `pageInit(page)`：ページルートのノード `PAGE` と `__GetElementUniqueID` 識別子を記録します
- `renderFlagSet(flag)`：初回フレームの同期レンダリング段階かをマークし、この間に追加のマイクロタスクフラッシュをキューに投入しません
- `flushSchedule()` / `flushNow()`：マイクロタスクで複数回の DOM プリミティブ変更を集約し、`__FlushElementTree` を一括で呼び出します

### 2スレッド言語パッケージブリッジ

`@webc.site/lynx/bridge.js` からインポート（定数名 `MSG_I18N_LOAD`、`MSG_I18N_DATA` は `const.js` で定義）：

- `mtsI18nBind(onMessage, i18nApply)`：メインスレッドで `webc:i18n:data` を監視し、言語パッケージを受信した後にランタイムキャッシュに書き込み、ページ更新をトリガーします
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`：バックグラウンドスレッドで `webc:i18n:load` を監視し、`lang_map` に基づいて該当言語のコンパクト JSON パッケージをリクエストしてメインスレッドへ返送します

### clipWrite

`@webc.site/lynx/clip.js` からインポートし、`globalThis.NativeModules?.bridge?.send('clipboard:write', text)` 経由でホストへクリップボード内容を書き込みます。

### scrollBind

`@webc.site/lynx/scroll.js` からインポート：

- `scrollBind(root, view, _inner, bar, si, is_h = false)`：`scroll-view` のスクロール方向を設定しシステムスクロールバーを非表示にし、`scroll` と `contentsizechanged` イベントを監視してスライダーの位置と不透明度を同期します。`[sync, unmount]` を返します。
