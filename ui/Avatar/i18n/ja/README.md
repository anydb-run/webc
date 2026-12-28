# 円形アバター

`webc add Avatar` を実行します。アカウント一覧またはプロフィールに表示されるアバターは、画像を中央基準で円形にクロップします。

```js
import Avatar from './ui/Avatar/_.js'

const unmount = Avatar(host, '/avatars/mira.webp', 'Mira')
```

- `Avatar(dom, url, alt?)` は画像をマウントし、アンマウント関数を返します。画像の隣に既にニックネームがある場合、代替テキストは省略されます。
- アバターURLがない場合はマウント不要です。画像の読み込みに失敗した場合、コンポーネントは自身で除去され、イニシャル・プレースホルダー画像・破損画像は表示されません。
- 静的アバターには命名エクスポートの `avatarClass(dom, cls, alt?)` を使用できます。`.Avatar.Sunset` に `background-image: url('./svg/sunset.svg')` を設定し、`avatarClass(host, 'Sunset', 'Mira')` を呼び出すだけです。返り値もアンマウント関数です。
- 既定の直径は 40 ピクセルで、コンテナに `--avatar-size` を設定するとサイズを調整できます。ページを離れる際は `unmount()` を呼び出してください。

[Auth](https://webc.site/zh/ui/Auth) はアカウント一覧の任意のアバターURLを使用します。アバターはアカウント行の末尾に配置されます。ログアウト済みのアカウントのアバターにはグレースケールフィルターが適用され、その他のアカウントは元の色のままです。
