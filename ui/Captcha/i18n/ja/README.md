# マルチラウンドバイナリクリック型CAPTCHA

`@i18n.site/icode` バイナリエンコーディングプロトコルに基づくクリック認証コンポーネント。`POST /captcha` によるチャレンジ取得、失敗時のその場でのリフレッシュ、多言語リアルタイム切り替え、FIFO 連続ポップアップキューを内蔵し、`hix` フレームワークのサーバーサイド認証ミドルウェアおよび `reqCap` アクティブ認証に対応。

- マウント：`Captcha(dom, onSubmit, opt_li?)` はアンマウント関数を返す。`POST` リクエストで `CAP_PATH`（デフォルト `/captcha`）から `Challenge` フレームを取得；クリック完了後に `(Seed, Vec<(u16, u16)>)` をエンコードして `onSubmit(frame, signal)` を呼び出す：`Uint8Array` を返す場合はその場でチャレンジをリフレッシュ、`false` を返す場合はチャレンジを再取得、`true` または `undefined` を返す場合は完了状態に移行し `CAP_DONE` をトリガー
- ポップアップ：`captchaOpen(onSubmit, opt_li?)` はガラス状ポップアップ内で認証を実行し `onSubmit` を透過；完了時は `true` を返す、ポップアップを閉じた場合や外部 `CAP_SIGNAL` による中止時は `undefined` を返す
- 統合：`captchaSolver(opt_li?)` は `[handler, abort]` FIFO 連続ポップアップハンドラーを返す；`captchaSolve` はデフォルトインスタンスで、`netConf([[NET_ON_CAPTCHA, captchaSolve]])` に直接渡せる。複数の認証リクエストが並行してトリガーされた場合は先着順でポップアップを一つずつ表示；キューで待機中の呼び出しが `AbortSignal` によって中止された場合は現在のポップアップを中断せずに即座に抜ける、現在のアクティブ呼び出しを中止するかポップアップを閉じると次の待機項目に切り替わる
- コーディング/デコーディング：`js/codec.js` が `@i18n.site/icode` を再利用して `challengeDecode` と `clickEncode` をエクスポート；座標は数値配列として直接渡す

## オプション定数（`[[キー, 値], ...]`）

- `CAP_PATH`：チャレンジフレーム取得用の `POST` パスまたはアドレス、デフォルト `/captcha`
- `CAP_CHALLENGE`：任意でバイナリチャレンジフレーム `Uint8Array` をプリロード；解析失敗時は自動的に `CAP_PATH` にフォールバック
- `CAP_DOM`：任意のポップアップマウント用コンテナノード
- `CAP_SIGNAL`：任意の `AbortSignal`；中止時にポップアップを閉じ、進行中リクエストをキャンセル
- `CAP_DONE`：任意の完了コールバック；成功状態の表示が終了した後にトリガー
- `SOLVER_FN` / `SOLVER_ABORT`：`captchaSolver()` が返すタプルのインデックス定数
