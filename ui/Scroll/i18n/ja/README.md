# 軽量双端仮想オーバーレイスクロールバーコンテナ

ネイティブスクロールバーを非表示にし、縦横両軸にフローティングドラッグスライダーを描画します。WebおよびLynxの`scroll-view`と互換性があります。

## 使用例

```js
import Scroll from './Scroll/_.js'
import { $add, $div } from '@webc.site/web'

const [inner, unmount, sync] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## パラメータと戻り値

- `dom`：外側の固定高さまたは固定幅ホストノード
- `axis`：スクロール方向、`'v'`（縦方向）または`'h'`（横方向）
- `cls`：追加スタイルクラス名
- 戻り値 `[inner, unmount, sync]`：コンテンツコンテナ、破棄関数、サイズ再計算関数
