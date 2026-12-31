# 携帯電話とSMSログインプラグイン

[Auth](../Auth/) 向けの独立した携帯電話チャネルプラグインで、必要に応じてSMSログイン、携帯電話パスワードログイン、認証コード送信、パスワードリセット、登録コールバックを注入します。

## 使用方法

```js
import { use } from './ui/user/_.js'
import authSms from './ui/AuthSms/_.js'

const off = use(
  authSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone, 'auth')
)
```

- パラメータは位置指定で渡します：`(smsLogin?, phoneLogin?, send?, reset?, signup?, phone_name = 'auth')`。
- 携帯電話パスワードログインとSMSログインを同時に有効にした場合、上部のタブで必要に応じて [DropChoice](../DropChoice/) を動的に読み込み、サブ方式の切り替えを提供します。
- 一方の方式のみを有効にした場合、`DropChoice` は読み込まれません。
- [InputPhone](../InputPhone/) は、携帯電話フォームを開いた際にのみ動的 `import` を介して必要に応じて読み込まれます。
