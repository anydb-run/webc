# メールログイン・登録プラグイン

[Auth](../Auth/) 向けの独立したメールチャネルプラグインで、必要に応じてメールパスワードログイン、認証コード送信、パスワードリセット、登録コールバックを注入します。

## 使用方法

```js
import { use } from './ui/user/_.js'
import authMail from './ui/AuthMail/_.js'

const off = use(authMail(loginEmail, sendEmail, resetEmail, signupEmail))
```

- パラメータは位置順で渡します：`(login, send?, reset?, signup?)`。
- `send` または `signup` を省略すると登録入口が非表示になり、`login`、`send` または `reset` を省略するとパスワードリセット入口が非表示になります。
- メール入力コンポーネント [Input](../Input/) は、メールフォームが開かれたときにのみ動的 `import` によって必要に応じてロードされます。
- `off()` を呼び出すといつでもこのプラグインを解除でき、Auth 画面のナビゲーションバーと登録/リセット入口はリアルタイムで更新されます。
