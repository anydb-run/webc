# Bidirekta ligado inter loka stoko kaj paĝa stato

En la retumilo, ligu ĉenojn laŭ ŝlosilnomo. Re uzu [store](https://webc.site/zh/ui/store) por legi kaj skribi en localStorage, [rx](https://webc.site/zh/ui/rx) por sinkronigi ekzemplerojn sur la sama paĝo, kaj [dom](https://webc.site/zh/ui/dom) por kompartigi la storage-aŭskultadon inter taboj.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` prenas neblankan ŝlosilnomon kaj ĝisdatigan funkcion. Ĉe la unua ligado, ĝi tuj vokas `apply(value)`. Se nenia registro ekzistas aŭ la stoko ne disponeblas, oni transdonas blankan ĉenon.
- `save(value)` skribas ĉenon kaj informas la aliajn ligojn kun sama ŝlosilo, sed ne skribas reen al la iniciinto. Ne estigas informon por ripetata valoro. Kiam alia tabo modifas aŭ forigas la registron, oni relegas la ŝlosilon.
- Uzu malsamajn ŝlosilnomojn por malsamaj kampoj. Eĉ kiam la stoko ne disponeblas, oni povas sinkronigi la jam montitajn ekzemplerojn sur la nuna paĝo.
- `unbind()` nuligas la ligon kaj malaktivigas la skribfunkcion revenigitan ĉi-foje. Oni povas voki ĝin plurfoje.
