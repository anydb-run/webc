# 年別グループの日付カード・タイムライン・ナビゲーション

ブログ記事一覧とバージョンログ向けの年別日付カードリスト。デスクトップではスティッキーサイドバー、狭幅画面（`<= 860px`）ではページ幅いっぱいの通常リストにフォールバック。CSRレンダリングとSSG静的ハイドレーションに対応。

## 使用例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'ブログ',
  [['2026', [['エンジンリリース', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// 段階的ハイドレーションによる静的DOM（タグ用ドロップダウンフィルタをマウント）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## パラメータとエクスポート

- デフォルトエクスポート `Timeline(dom, title, group_li, onPick, extraRender)`：`{ setGroups, setActive, setTitle, unmount }` を返す
- 名前付きエクスポート `timelineHydrate(root)`：SSRで直接出力された `.TagFilter` ドロップダウンを `ui/TagFilter` にハイドレーション。カードの `data-tag` に基づき、一致しないカードと空の年を非表示にし、アンマウント関数を返す
