# 同一コンテナ内での進みと戻り

各ページを開くたびに、まず前のページのノードとリスナーをクリアします。戻る際は指定された関数を呼び出してページを再構築し、パスワードや認証コードなどのフォーム内容はキャッシュしません。

```js
const nav = StepNav(dom),
  show = (index) => {
    const body = $div(),
      [header, un_li] = nav.open(body, index ? () => show(0) : undefined),
      { init } = header()
    init(index ? '詳細' : '一覧', '一覧に戻る')
    if (!index) {
      const button = $btn('Btn')
      $txt(button, '詳細を見る')
      $add(body, button)
      un_li.push($on(button, 'tap', () => show(1)))
    }
  }

show(0)
```

- `nav.open(body, onBack?)` は新しいページをマウントし、`[header, un_li]` を返します。現在のページのクリア関数を `un_li` に追加します。
- タイトルが必要な場合は `header()` を1回呼び出します。`init(title, backLabel)` でテキストを更新するか、タブバーを `head` に配置します。`setBack(fn)` を呼び出して戻る操作を変更し、`undefined` を渡すと戻るボタンを非表示にします。
- `nav.back()` は戻るボタンをクリックした時と同じ動作をします。コンテナから離れる際は `nav.unmount()` を呼び出します。
