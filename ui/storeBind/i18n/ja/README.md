# ローカルストレージとページ状態の双方向バインディング

ブラウザ内でキー名と文字列をバインドします。[store](https://webc.site/zh/ui/store) を再利用して localStorage の読み書きを行い、[rx](https://webc.site/zh/ui/rx) で同一ページ内のインスタンスを同期し、さらに [dom](https://webc.site/zh/ui/dom) を使ってタブをまたいで storage リスナーを共有します。

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` に空でないキー名と更新関数を渡します。初回バインド時に `apply(value)` が直ちに呼び出されます。記録がない場合やストレージが利用できない場合は空文字列が渡されます。
- `save(value)` で文字列を書き込み、同じ名前の他のバインドに通知します。ただし、通知元自身には書き戻しません。値が重複している場合は通知されません。タブをまたいで変更が行われたり、記録がクリアされたりした場合は、そのキーを再読み込みします。
- 異なるフィールドには異なるキー名を使用します。ストレージが利用できない場合でも、現在ページにマウント済みのインスタンスは同期可能です。
- `unbind()` でバインドを解除し、今回返された書き込み関数を無効にします。複数回呼び出すことができます。
