# Komponen carian panel arahan global

Butang carian kaca kabur bulat yang dipadankan dengan panel penapis timbul, menyokong kekunci pintas `/` dan `Cmd+K`, mengemas kini sumber data carian secara automatik tanpa menyegarkan semasa menukar bahasa, pemilihan atas-bawah melalui papan kekunci, serta susun atur adaptif papan kekunci maya pada peranti mudah alih.

## Contoh penggunaan

```js
// Cara 1: Hantar (lang) => pemuat senarai, mengemas kini data secara automatik tanpa menyegarkan semasa menukar bahasa
const [setList, unmount] = Search(
  nav_right,
  (lang) => fetchCatalog(lang),
  modal_host,
  ([name, , href]) => go(href || '/' + name)
)

// Cara 2: Gunakan $i18n untuk menghantar senarai terkini secara aktif (berkuat kuasa serta-merta semasa panel dibuka)
const un_i18n = $i18n((copy_title, copy_brief) => {
  setList([[copy_title, copy_brief, '/Copy']])
})
```

## Parameter dan eksport

- Eksport lalai `Search(dom, source, pop_dom, onPick)`: memasang butang carian dan kekunci pintas global, mengembalikan `[setList, unmount]`
- Eksport bernama `searchOpen(pop_dom, source, onPick, onClose)`: terus memaparkan panel carian dan mengembalikan fungsi penutupan
- `source`: menyokong tatasenarai `[name, brief, href?]` atau fungsi pemuatan dinamik `(lang) => list | Promise<list>`
