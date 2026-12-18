# RPCにログインが必要な場合、自動的にログインダイアログを開く

`webc add Auth.hix` を実行して [Auth](https://webc.site/zh/ui/Auth) と RPC アダプターをインストールします。サイト全体で [api の init(url)](https://webc.site/zh/ui/api) が呼び出されている場合、アカウント管理を初期化してログイン方法を選択するだけで、ポップアップを再度バインドする必要はありません。

## 単独での接続

```js
import { init as initRpc } from './ui/hix/_.js'
import { init as initAuth, setEmail } from './ui/Auth/_.js'
import authHix from './ui/Auth.hix/default.js'

const offRpc = initRpc('https://api.example.com'),
  offAccounts = initAuth(accountLi, switchAccount, signout, signoutAll, forget),
  offEmail = setEmail(loginEmail),
  offDialog = authHix()
```

## アカウントインターフェースの返却値

アダプターは [Auth のアカウントインターフェース](https://webc.site/zh/ui/Auth) を直接使用します。接続によって生成された RPC において、各関数が成功した後の結果は以下の通りです。

- `accountLi()` は `[uid, name, state, method, account?, avatar?]` で構成される配列を返します。空のリストの場合は `[]` を返します。サードパーティアカウントの `method` はプラットフォーム ID であり、プラットフォーム名はフロントエンドで翻訳されます。任意の `avatar` はアバターの URL です。
- `loginEmail(email, password)` と `switchAccount(uid)` は `[uid, name]` を返します。携帯電話のパスワード、SMS、サードパーティによるログインもこの形式を使用します。
- `signout(uid)`、`signoutAll()`、`forget(uid)` は `ACCEPTED`（1）を返します。操作が拒否された場合は `REJECTED`（0）、ログイン時にアカウントが未登録の場合は `NOT_REGISTERED`（-1）を返します。リクエストに異常が発生した場合は直接例外がスローされます。

## ログインポップアップと元のリクエスト

- `authHix()` は `authDialog` を RPC にバインドします。カスタムポップアップを使用する場合は `init(dialog)` を呼び出します。どちらの方法でもアンバインド関数が返されます。
- `dialog()` は `[result, close]` を返します。ログインに成功した場合、`await result` で `[uid, name]` が取得され、閉じられた場合は `false` が取得されます。`close()` はインターフェースを閉じるだけで、すでに送信されたログイン処理は引き続き実行されます。
- `NeedSignin` が受信された場合、同時リクエストは 1 つのポップアップを共有します。各リクエストは依然として元の状態で失敗しますが、ログイン成功後、再試行するかどうかはビジネスロジックで判断します。アカウント管理が初期化されていない場合は、ポップアップは表示されません。
- サイト切り替え時には `offDialog()` を呼び出してポップアップを閉じ、バインドを解除します。その後、`offEmail()`、`offAccounts()`、`offRpc()` を呼び出して他の設定を解放します。
