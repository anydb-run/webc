# 多言語切り替えボタンと仮想スクロール選択ポップアップ

`@i18n.site/lang` の言語リストを統合し、`Box` と `Scroll` を組み合わせてリフレッシュなしの言語切り替え体験を提供します。

ボタンをクリックすると、まず `Load` がポップアップ表示され、続いて言語リストとスクロールコンポーネントを読み込みます。待機中は閉じることができ、読み込み失敗時はポップアップ内で再試行できます。

## 導入のポイント

カスタムアプリケーションのエントリでは、まず `ui/$i18n/_.js` から `init(lang_li, from_lang, initial)` をインポートして呼び出します。`I18n(dom)` はデフォルトで実行時の言語リストを使用します。`code_li` を指定すると範囲を限定できます。選択時にコンポーネントはまず `setLang(code)` を呼び出し、次にオプションの `onPick(code)` を実行します。ここで URL を更新するのが適しています。

## 使用例

```js
const unmount = I18n(nav_dom, CODE, modal_host, (lang) => {
  console.log('selected:', lang)
})
```

## インターフェース説明

- デフォルトで `I18n(dom, code_li, pop_dom, onPick)` をエクスポート：言語アイコンボタンをマウントし、`unmount()` を返します。
- 名前付きエクスポートの `i18nOpen(pop_dom, code_li, onPick, onClose)` は、言語選択ウィンドウを直接ポップアップ表示し閉じる関数を返します。例えば `const close = i18nOpen(document.body, ['zh', 'en'], onPick)`。
