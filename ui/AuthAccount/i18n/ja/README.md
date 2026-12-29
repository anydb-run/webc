# 複数アカウント管理プラグイン

[Auth](../Auth/) 向けの独立したアカウント一覧・切り替えプラグインです。未登録の場合、[ManageList](../ManageList/)、[Avatar](../Avatar/)、[Pop](../Pop/)、[Scroll](../Scroll/) は読み込まれません。

## 使用方法

```js
import { use } from './ui/user/_.js'
import authAccount from './ui/AuthAccount/_.js'

const off = use(authAccount(renderAvatar))
```

- オプションパラメータ `renderAvatar(dom, avatar)` でアバターのレンダリングをカスタマイズできます。省略した場合、デフォルトで [Avatar](../Avatar/) が使用されます。
- 一覧に表示されているログアウト済みアカウントの再ログインアクションは、現在登録されているチャネルとサードパーティ製プラグインによって動的に決定されます。
- このプラグインが登録されていない場合、`Auth` は直接ログインフォームに遷移し、アカウント一覧と一覧に戻るボタンは表示されません。
