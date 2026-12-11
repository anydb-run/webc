# マルチラウンドバイナリクリック型CAPTCHA

依存ゼロのバイナリフレームプロトコルに基づくクリック型CAPTCHAコンポーネント。マルチランゲージのリアルタイム切替、生成・検証インターフェースURLの設定に対応し、クリック検証はすべてバックエンドで完結する。

- マウント：`Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` アンマウント関数を返す
- ポップアップ：`captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` ガラス調ポップアップ内で検証し、バックエンドから返されたバイナリ通行トークン `Uint8Array` を取得
- プロトコルデコードモジュールは `js/` ディレクトリにあり、座標配列を返し、動的オブジェクトアロケーションはゼロ

## パラメータ

- `dom`：マウント対象のコンテナノード
- `create_url`：バイナリチャレンジフレームを取得する `GET` インターフェースURL（必須）
- `verify_url`：バイナリクリック座標を送信する `POST` インターフェースURL（必須）
- `browser_id`：ブラウザバインド識別子 `string | Uint8Array`（必須、デフォルト生成なし）
- `fetch_bin`：バイナリリクエスタ（必須）、シグネチャは `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass`：検証成功コールバック。バックエンドから返された通行トークン `Uint8Array` を引数に受け取る
