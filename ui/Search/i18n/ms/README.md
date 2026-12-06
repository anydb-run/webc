# Komponen carian panel arahan global

Butang carian kaca kabur bulat yang digabungkan dengan panel penapis timbul, menyokong pintasan `/` dan `Cmd+K`, pemilihan atas-bawah melalui papan kekunci, serta susun atur adaptif papan kekunci lembut pada peranti mudah alih.

## Contoh penggunaan

```js
const unmount = Search(
  nav_right,
  () => [['Copy', 'Salin komponen dengan satu klik', '/Copy']],
  modal_host,
  ([name, , href]) => console.log(name, href)
)
```

## Parameter dan eksport

- Eksport lalai `Search(dom, listGet, pop_dom, onPick)`: memasang butang carian dan pintasan global, serta mengembalikan `unmount()`
- Eksport bernama `searchOpen(pop_dom, listGet, onPick, onClose)`: terus memaparkan panel carian dan mengembalikan fungsi penutupan
- `listGet`: menyokong tatasusunan atau fungsi segerak/asinkron yang mengembalikan senarai `[name, brief, href?]`
