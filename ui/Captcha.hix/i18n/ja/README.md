# hix リクエストに CAPTCHA を組み込む

[hix](https://crates.io/crates/hix) の Rust バックエンドは [hix_captcha](https://crates.io/crates/hix_captcha) を使用して CAPTCHA リクエストを処理し、[captcha_verify](https://crates.io/crates/captcha_verify) によって問題の生成と検証を行います。フロントエンドで `webc add Captcha.hix` を実行すると、CAPTCHA コンポーネントとネットワーク依存関係が同時にインストールされます。

## ローカルデモ

Hix リポジトリの `demo` ディレクトリで `./build.sh` を実行し、続けて `PORT=18762 ./target/debug/hix_demo` を実行します。このページのインタラクティブデモは `POST /captcha` を通じて実際の問題を取得し、問題画像のサイズと WebP のファイルサイズを表示します。すべてのアイコンをクリックすると `todo.verify` が呼び出され、Rust で検証が行われます。不正解の場合は新しい問題が提供され、ToDo データは変更されません。

ブラウザ内だけで体験したい場合は、[Captcha](https://webc.site/zh/ui/Captcha) のオフラインデモを開いてください。

## サイト全体のデフォルト設定

`webc add api` を実行した後、[init(url)](https://webc.site/zh/ui/api) を呼び出します。`ui/Captcha.hix/default.js` にはすでに CAPTCHA ポップアップがバインドされています。このファイルは問題取得関数の設定のみを担当し、回答はアダプターによって元の RPC に返されます。

検証が必要なリクエストは順にキューに入ります。現在のリクエストの番が回ってきたときにのみポップアップを開き CAPTCHA コンポーネントを読み込み、その間は `Load` が表示されます。リクエストのキャンセルやサイトからのログアウト後、期限切れの CAPTCHA はマウントされません。

## CAPTCHA のみ有効にする

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## 問題取得のカスタマイズ

`ui/Captcha.hix/default.js` を編集します。`init(fetchChallenge)` で問題取得関数を登録し、無効化関数を返します。デフォルトの `load(signal)` は `AbortSignal` を受け取り、`Promise<Uint8Array>` を返します。

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## グローイングポイントクリック

デフォルトでは問題ごとに 1 ラウンドです。コンポーネントはサーバーから返されたアニメーション WebP をブラウザに直接渡して再生し、3 つのヒントアイコンを順に表示します。ユーザーがすべてクリックすると、アダプターは問題の識別子と元画像の座標を回答としてエンコードし、現在の呼び出しを再試行します。問題が変更されると、前のアニメーションとヒント画像の一時 URL が解放されます。

## 問題取得と送信の結果

- `POST /captcha` のレスポンスボディは hix のバイナリ形式の問題です。アダプターはこれを `[seed, round_li, width, height]` にデコードし、[Captcha](https://webc.site/zh/ui/Captcha) に渡します。リクエストが失敗した場合はエラーがスローされます。
- `send(answer)` はエンコードされた回答を使用して元の RPC を再試行します。再度 CAPTCHA が必要になった場合は問題のバイト列が返され、空のバイト配列は問題の再取得が必要であることを示します。`true` が返された場合は CAPTCHA フローが終了したことを意味し、元の RPC のビジネス結果またはエラーは引き続き元の呼び出し元が受け取ります。
- 通常リクエストまたはストリーミングリクエストの最初のフレームで `STATE_CAPTCHA` が受信されると、自動的にポップアップが表示されます。問題が既にある場合は直接表示され、問題がない場合や更新をクリックした場合にのみ `POST https://api.example.com/v1/captcha` をリクエストします。
- クライアントは元の呼び出しを単独で再試行し、回答をリクエストボディの `extra_li` に書き込みます。タイプは `EXTRA_CAPTCHA_ANSWER` です。回答はバイナリ形式で直接使用され、その他の拡張フィールドは変更されません。不正解の場合は同じポップアップ内で問題が切り替わります。ビジネスリクエストを送信する前に検証が必要な場合は、`reqCap` または `streamCap` を呼び出します。
- 複数のリクエストが順にポップアップを表示し、それぞれが回答を提出します。ポップアップが閉じられると、対応するリクエストは `AbortError` で終了します。サイトを切り替える前に `unset()` を呼び出し、ポップアップを閉じてキューをキャンセルし、設定を無効化します。
