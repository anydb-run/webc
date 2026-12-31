# Dvosmerno povezovanje lokalnega pomnilnika s stanjem strani

V brskalniku povežite niz s ključem tipke. Ponovno uporabite [store](https://webc.site/zh/ui/store) za branje in zapisovanje v localStorage, [rx](https://webc.site/zh/ui/rx) za sinhronizacijo primerkov na isti strani ter [dom](https://webc.site/zh/ui/dom) za skupno poslušanje sprememb storage-ja med zavihki.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` sprejme neprazen ključ in funkcijo za posodobitev. Ob prvem povezovanju nemudoma pokliče `apply(value)`. Če zapisa ni ali pomnilnik ni na voljo, se preda prazen niz.
- `save(value)` zapiše niz in obvesti druga povezovanja z istim ključem, vendar ne pošlje spremembe nazaj izvornemu primerku. Pri enakih vrednostih obvestila ni. Ob spremembi ali brisanju zapisa v drugem zavihku se ta ključ znova prebere.
- Za različna polja uporabite različne ključe. Tudi ko pomnilnik ni na voljo, se lahko še vedno sinhronizirajo že priklopljeni primerki na trenutni strani.
- `unbind()` prekine povezavo in onemogoči funkcijo za zapis, ki jo je ta klic vrnil. Klic je mogoče ponoviti.
