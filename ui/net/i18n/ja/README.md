# グローバルネットワークとインターフェース設定

`@i18n.site/icode/hix/net.js` に基づく軽量グローバル設定およびリクエストツールモジュール。`globalThis.fetch` は変更しません。

- `netConf(opt_li)`：`[キー定数, 値]` のタプルリストにより、グローバルAPIプレフィックス、トランスポート層、CAPTCHA処理関数、エラーコールバックを設定
- `apiUrl(path)`：相対パスをグローバル`NET_API`（`CONF[NET_BASE]`）プレフィックスに結合し、絶対アドレスはそのまま返す
- `fReq` / `fTxt` / `fJson` / `fBin`：デフォルトで認証情報を含み、現在の`@webc.site/i18n`言語ヘッダー`accept-language`を自動付与。ネットワークエラーまたは非成功ステータス時に`NET_ON_ERR`を自動トリガー
- `fRaw(url, init)`：`apiUrl`を結合し、認証情報と`accept-language`を含めて`[status, Uint8Array]`を返す。ステータスコードを独自に判別する必要があるバイナリ通信コンポーネント向け
- `optPick(opt_li, key)`：`[[キー, 値], ...]`リストから、後書き込み上書き順で設定項目を読み取る

## 設定項目定数

- `NET_API`：メインAPIプレフィックス。`set(NET_BASE, val)`で書き込み
- `NET_FETCH`：カスタムトランスポート関数`(url, init) => Promise<Response>`。`null`を渡すとネイティブ`fetch`に復元
- `NET_ON_CAPTCHA`：`set(ON_CAPTCHA, fn)`に登録されるCAPTCHA処理関数
- `NET_ON_ERR`：グローバルエラーコールバック`(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// グローバルインターフェースプレフィックス、CAPTCHAポップアップ、エラー通知を設定
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
