# 年別グループの日付カード・タイムライン・ナビゲーション

ブログ記事一覧とバージョンログ向けの年別日付カードリスト。デスクトップではスティッキーサイドバー、狭幅画面（`<= 860px`）ではページ幅いっぱいの通常リストにフォールバック。CSRレンダリングとSSG静的ハイドレーションに対応。

## 導入のポイント

タイムラインはグループリストをデータソースとして使用します。`onPick(href, name)` が渡された後、アプリケーションが遷移を処理します。`init(title, group_li)` でタイトル、年ごとのグループ、および総数を同期して更新します。`setActive(indexOrHref)` で現在の項目のみを個別に更新します。静的ページの場合は、`timelineHydrate(root)` を呼び出してタグのフィルタリングを継承するだけです。

## 使用例

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('ブログ', [
  ['2026', [['エンジンリリース', '12-06', '/blog/release', true, '2026-12-06']]]
])

// 段階的ハイドレーションによる静的DOM（タグ用ドロップダウンフィルタをマウント）
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## パラメータとエクスポート

- `Timeline(dom, onPick = null, extraRender = null)` は `[init, setActive, unmount]` を返します。
- `init(title, group_li)` でタイトル、グループ、および件数を更新します。各グループは `[年, 記事リスト]` の形式で、各記事は `[タイトル, 日付, リンク, 選択済みフラグ, ISO日付]` の形式です。リンクはデフォルトで空文字列、選択済みはデフォルトで false、ISO日付が省略された場合は表示用の日付テキストが使用されます。
- `setActive(indexOrHref)` で、0 からのインデックスまたはリンクアドレスに基づき現在の項目を更新します。`onPick(href, name)` が渡されている場合、カードをクリックしてもネイティブの遷移は阻止されコールバックが実行されます。コールバックが完了した後、アプリケーションが遷移を決定します。
- `extraRender(act)` は、初回マウント時に操作エリアのノードを受け取り、ボタンやコンポーネントを追加できます。クリーンアップ関数を返す必要があります。
- `timelineHydrate(root)` を名前付きエクスポートします。SSR で直接出力された `.TagFilter` のドロップダウンを `ui/TagFilter` として水合（hydrate）し、カードの `data-tag` に基づいて一致しないカードや空の年を非表示にします。アンインストール関数を返します。
