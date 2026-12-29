# ログイン状態とプラグイン登録

`user` は UI もスタイルも持たない純粋なスクリプト基盤であり、[Auth](../Auth/) および各プラグイン可能なログインコンポーネント（[AuthMail](../AuthMail/)、[AuthSms](../AuthSms/)、[AuthOauth](../AuthOauth/)、[AuthAccount](../AuthAccount/)）の間でアカウント状態、タブ間ブロードキャスト、プロトコル定数を共有するために使用されます。

## グローバル状態とセッションインターフェース

- `USER_ID`：現在のログインユーザーID。未ログイン時は `0`
- `USER`：現在のユーザー行配列 `[uid, name, state, via, account?, avatar?]`。未ログイン時は `null`
- `USER_LI`：ローカルアカウントリストのスナップショット
- `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)`：アカウントのバックエンドインターフェースをバインドします
- `onAuth(renderUser, showError?)`：アカウント変更を購読します。初回購読時に即座にクエリをトリガーし、最新スナップショットを再生成します
- `authRefresh()`：現在のアカウントスナップショットを更新し、同一オリジンのタブに通知します
- `setBroadcast(name)`：`BroadcastChannel` によるタブ間無効化通知の有効/無効を切り替えます
- `use(...plugin_li)`：プラグインIDに基づいてプラグインを登録または置換し、自身のみを解除するクリーンアップ関数を返します
- `pluginLi()` / `onPlugin(fn)`：現在登録済みのプラグインリストを読み取るか購読します
- `sessionNew(onState?)`：完全に分離されたセッションとプラグイン登録インスタンスを作成し、デモやマルチインスタンスシナリオで使用されます

## プロトコル定数

すべてのステータスコード、モード番号、配列インデックス定数は `./ui/user/_.js` から一元的にインポートします。純粋な配列タプル通信を採用し、オブジェクトインターフェースは使用しません：

- 結果とステータス：`NOT_REGISTERED`（-1）、`REJECTED`（0）、`ACCEPTED`（1）、`EXITED`（0）、`SIGNIN`（1）、`CURRENT`（2）
- モードとプラグイン番号：`EMAIL`（1）、`SIGNUP`（2）、`RESET`（3）、`SMS`（4）、`PHONE`（5）、`PROVIDER`（6）、`MANAGE`（7）、`ACCOUNT`（8）
- プラグインタイプ：`PLUG_CHANNEL`（1）、`PLUG_OAUTH`（2）、`PLUG_ACCOUNT`（3）
- アカウント行インデックス：`U_ID`、`U_NAME`、`U_STATE`、`U_VIA`、`U_ACCOUNT`、`U_AVATAR`
