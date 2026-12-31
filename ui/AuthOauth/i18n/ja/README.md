# サードパーティ認証ログインプラグイン

[Auth](../Auth/) 向けの独立したサードパーティアカウントログインプラグイン。必要に応じて認証コールバックとプラットフォームリストを注入し、ログインフォームを開く際に [DropBar](../DropBar/) を動的に読み込みます。

## 使い方

```js
import { use } from './ui/user/_.js'
import authOauth from './ui/AuthOauth/_.js'
import PROVIDER_LI from './ui/AuthOauth/provider_li.js'

const off = use(authOauth(authorize, PROVIDER_LI))
```

- パラメータは位置で指定します：`(authorize, provider_li)`。
- 各項目の形式は `[表示名, CSSクラス名, プラットフォームの数字ID]` で、ID は `1` から `8` を避けてください。
- `provider_li.js` には、よく使われる9つのプラットフォームと対応するアイコンのスタイルが組み込まれています。カスタムプラットフォームを使用する場合は、このファイルをインポートしなくても構いません。
