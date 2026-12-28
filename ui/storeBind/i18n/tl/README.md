# Two-way binding ng local storage at estado ng page

Sa browser, i-bind ang string sa pangalan ng key. Gamitin muli ang [store](https://webc.site/zh/ui/store) para magbasa at mag-isulat sa localStorage, ang [rx](https://webc.site/zh/ui/rx) para i-sync ang mga instance sa iisang page, at ang [dom](https://webc.site/zh/ui/dom) para ibahagi ang storage listener sa iba't ibang tab.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` — magpasa ng key na hindi empty at isang update function. Sa unang pag-bind, agad na tatawagin ang `apply(value)`. Kung walang record o hindi magagamit ang storage, magpapasa ng empty string.
- `save(value)` — susulat ng string at aabisuhan ang ibang binding na may parehong pangalan, pero hindi mag-write-back sa nagpadala. Kung pareho ang value, hindi magpapadala ng abiso. Kapag may binago o binura ang record sa ibang tab, babasahin muli ang key na iyon.
- Gumamit ng magkakaibang pangalan ng key para sa iba't ibang field. Kahit hindi magagamit ang storage, maaari pa ring i-sync ang mga naka-mount na instance sa kasalukuyang page.
- `unbind()` — tatanggalin ang binding at ide-deactivate ang write function na ibinalik sa pagkakataong ito. Maaari itong tawagin nang paulit-ulit.
