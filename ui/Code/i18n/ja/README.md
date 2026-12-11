# 明るい色のコード表示コンテナとワンクリックコピー

明るい色の微グラデーションガラス質感のコードブロックと1行コマンドボックス。`Copy` アイコン付きコピーボタンを内蔵。

## 使用例

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## パラメータと戻り値

- `dom`：マウントするホストノード
- `textGet`：コード文字列、または文字列を返す関数 `() => string`
- `lang`：任意の言語識別子
- `inline`：1行のコンパクトなコマンドモードを有効にするか。デフォルトは `false`
- `[setText, unmount]` を返す：内容更新関数とアンマウント・クリーンアップ関数
