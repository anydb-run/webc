# 差し替え可能なログインとアカウントシェル

`Auth` はログイン、新規登録、パスワードリセットのダイアログおよび組み込みフローの編成を担い、それ自体には特定のチャネル、サードパーティープラットフォーム、アカウントリストの実装は一切含まれません。状態管理、ブロードキャスト、プロトコル定数は純粋スクリプトモジュール [user](../user/) に配置されており、具体的な機能は `use(...)` を通じて必要に応じて登録します：

- [AuthAccount](../AuthAccount/)：複数アカウントの表示、切り替え、ログアウトと削除
- [AuthMail](../AuthMail/)：メールパスワードログイン、新規登録とパスワードリセット
- [AuthSms](../AuthSms/)：モバイルパスワードログイン、SMS認証コードログイン、新規登録とパスワードリセット
- [AuthOauth](../AuthOauth/)：サードパーティープラットフォームのOAuthログイン

未登録または対応するステップが有効化されていない場合、`InputPhone`、`DropBar`、`DropChoice`、`ManageList`、`Pop`、`Scroll`、`Avatar`、`TabLine`、`InputCode` および `BoxMd` はロードされず、ロード中は一律で [Load](../Load/) を表示します。

## 基本的な使い方

```js
import { init, onAuth, use } from './ui/user/_.js'
import { authOpen } from './ui/Auth/_.js'
import authAccount from './ui/AuthAccount/_.js'
import authMail from './ui/AuthMail/_.js'

init(accountLi, switchAccount, signout, signoutAll, forget, settings, agreementUrl)
use(
  authAccount(),
  authMail(loginEmail, sendEmail, resetEmail, signupEmail)
)
const off = onAuth((uid, rows) => {
  console.log(uid, rows)
})
```

- ログイン方法が1つのみ有効な場合（例：`AuthMail` のみ登録）は、上部の `TabLine` タブ切替バーは表示されません。
- 新規登録またはパスワードリセットで利用可能なチャネルが1つのみの場合、タップすると対応するフォームに直接遷移し、チャネル選択ページはスキップされます。2つ以上のチャネルがある場合は動的な選択ページが表示され、利用可能なチャネルがない場合はエントリポイントが非表示になります。
- `AuthAccount` が未登録の場合、開いた際にログインフォームに直接遷移し、アカウントリストに戻るボタンは表示されません。
- 独立した隔離インスタンスには `authBind()` を使用し、`[init, onAuth, authRefresh, setBroadcast, Auth, authDialog, use]` が返されます。

## デモと機能スイッチ

デモページでは「アカウント管理」「メール」「モバイルパスワード」「SMS」「サードパーティログイン」の5つのスイッチを備え、`use(...)` をリアルタイムに呼び出して登録済みプラグインの切替を行い、ナビゲーションバー、新規登録／パスワードリセットのチャネル選択ページ、アカウントリストの変化を検証します。
