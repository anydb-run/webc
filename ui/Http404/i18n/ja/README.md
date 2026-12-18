# 404エラーページコンポーネント

中央に配置された404メッセージと、リキッドガラス風の小さなゴーストとのインタラクションコンポーネント。眼球追従、怒り時のレーザー発射、クリックで爆発してリスポーンするイースターエッグを搭載し、`setHref`と`$i18n`でターゲットアドレスと言語をその場で切り替え可能。

## 使用例

```js
import Http404 from '@webc.site/ui/Http404.js'

const [setHref, unmount] = Http404(document.body, '/zh/', (href) => {
  history.pushState(null, '', href)
})
```

## パラメータと戻り値

- `dom`：マウント先のコンテナ要素
- `home_href`：ホームへのリンクアドレス。デフォルトは `'/'`
- `onHome(href, event)`：戻るボタンのクリックを任意でキャッチするコールバック（主にPJAX遷移で使用）
- 戻り値`[setHref, unmount]`：`setHref(next_href)`で戻るボタンのリンクを更新、`unmount()`でアニメーションループ・レーザー/キャンバスレイヤーをクリーンアップしコンポーネントを破棄
