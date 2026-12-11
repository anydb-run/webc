# 年別グループの日付カード・タイムライン・ナビゲーション

ブログ記事一覧やバージョンログ向けの、トップに固定される年別タイムライン・ナビゲーション。デスクトップでは外側シャドウのない液体ガラス風カードと `3px double` の選択枠で表示され、モバイル（`<= 860px`）では自動的に横方向吸着スライドバーに折りたたまれ、`Side` 全量アーカイブドローアと組み合わされる。CSR レンダリングと SSG 静的ハイドレーションに対応。

## 使用例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ブログ',
  [['2026', [['エンジンリリース', '12-06', '/blog/release', true, '2026-12-06']]]],
  document.body,
  (href) => {}
)

// 段階的ハイドレーションの静的 DOM
const unHydrate = timelineHydrate(document.getElementById('BlogSide'), document.body)
```

## パラメータとエクスポート

- デフォルトエクスポート `Timeline(dom, title, group_li, pop_dom, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }` を返す
- 名前付きエクスポート `timelineHydrate(root, pop_dom, onPick)`：モバイルのハイライトカードを中央に配置し、トリガーボタンにアーカイブドローアをアタッチ。アンマウント関数を返す
