# ドロップダウン操作メニュー

三角ボタンで操作を展開します。メニューはブラウザの最上位に表示され、ポップアップ内やスクロール可能なリスト内に配置できます。メニュー外部をクリックするか、リストをスクロールすると自動的に閉じます。

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('その他の操作', ['名前変更', 'コピーを作成'])
```

- `DropMenu` はテキスト操作に適しています。単一項目ではアイコンとテキストが中央揃えになります。複数項目のメニューでは、最も長い行に基づいて幅が決定され、テキストは左揃えになります。
- 各メニュー項目は `[コールバック, アイコンのスタイルクラス名?]` 形式です。クラス名を渡す場合、`.クラス名 > .Ico` でアイコンを設定できます。
- 3番目のパラメータは、トリガーボタンのスタイルクラス名です。`DropMenu` はデフォルトで `BtnIco` を使用します。
- `$i18n` コールバック内で `init(メニュー名, メニュー項目テキストリスト)` を呼び出すだけで言語を切り替えられます。ボタンとメニューは同じアクセシビリティ名を共有し、ホバー時にツールチップは表示されません。
- 上下の方向キーでメニューを開いたりフォーカスを移動したり、Enterキーで実行、Escキーで閉じてトリガーボタンに戻ります。
- `unmount()` を呼び出すと、コンポーネントとリスナーが削除されます。

## 導入のポイント

まず各項目のクリックコールバックを用意し、`init(trigger, label_li)` で同じ順序でボタンとメニュー項目の名前を設定します。言語のみ変更する場合は、ラベルを再設定するだけで済みます。アンマウント時に `unmount()` を呼び出してください。

## パラメータとエクスポート

- デフォルトエクスポート `DropMenu(dom, item_li, cls = 'BtnIco')` は、`[init, unmount]` を返します。各項目は `[pick, iconClass?]` 形式で、`cls` はトリガーボタンのスタイルクラス名です。
- 名前付きエクスポート `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` は、`[init, buttons, unmount]` を返します。`panel_cls` はパネルのクラス名を追加し、`fit(menu, width, height)` は浮遊レイアウトを調整、`nextRow(buttons, index, delta)` は複数行グリッドの方向キー移動を処理します。
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` は、作成済みのメニュー項目ノードを受け取り、`[init, unmount]` を返します。選択後、まずメニューを折りたたみ、次に `onPick(index)` を呼び出し、リンクのネイティブな遷移は保持されます。外部リンクメニューは [LinkMenu](https://webc.site/zh/ui/LinkMenu) を直接使用できます。

アイコンパネルには [DropGrid](https://webc.site/zh/ui/DropGrid) を、ボタンの自動格納には [DropBar](https://webc.site/zh/ui/DropBar) を、現在の項目を明示する場合は [DropChoice](https://webc.site/zh/ui/DropChoice) を使用します。
