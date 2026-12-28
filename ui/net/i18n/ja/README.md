# サイトリクエストの設定

`webc add net` を実行してコンポーネントをインストールし、`init(url)` でサイトのリクエスト先アドレスを設定します。

```js
import { init, setOnError } from './ui/net/_.js'
import { toastErr } from './ui/Toast/_.js'

const unset = init('https://api.example.com/v1'),
  offError = setOnError((label, err) => toastErr(label + ' ' + err))
```

- `init(url)` は完全な HTTP または HTTPS の URL 文字列を受け取ります。リクエストパスは単一の `/` で始まり、例えば `apiUrl('/user')` のようになります。URL が設定されていない状態で呼び出すとエラーが発生します。
- `setFetch(fn)` でトランスポート関数 `(url, init) => Promise<Response>` を注入します。`langFetch` は送信前に言語ヘッダーを付与します。
- `setOnError(fn)` のコールバックは、リクエスト先アドレスとステータスコードまたはエラーオブジェクトを受け取ります。明示的に中断した場合、エラーコールバックは呼び出されません。
- サイトを離れる際に `offError()` を呼び出してコールバックを登録解除し、`unset()` を呼び出して URL のバインドを解除します。

## HTTP インターフェースの戻り値

`apiUrl(path)` は、結合後の完全な URL 文字列を返します。以下のリクエスト関数はすべて `(path, init?)` を受け付け、デフォルトで認証情報と現在の言語ヘッダーを付与します。`await` を使って結果を読み取ります。

- `fReq` は生の `Response` を返し、レスポンスヘッダーやストリームを読み取ることができます。
- `fTxt` は本文の文字列を返し、本文が空の場合は空文字列を返します。
- `fJson` は解析後の JSON 値を返し、本文が空の場合は `undefined` を返し、形式が間違っている場合は解析例外をスローします。
- `fBin` は `Uint8Array` を返し、CAPTCHA などのバイナリデータを読み取るのに適しています。
- `fRaw` は `[status, bytes]` を返し、それぞれ数値のステータスコードと `Uint8Array` となります。統一された HTTP ステータスチェックとエラーコールバックをスキップし、ネットワーク異常は直接スローします。

最初の 4 つの関数は `fReq` のエラー処理を共有します。ネットワークリクエストが失敗した場合は、元のエラーをスローします。HTTP ステータスが 2xx、0、301、または 304 の場合はレスポンスを返し、その他のステータスではエラーコールバックをトリガーして生の `Response` をスローします。
