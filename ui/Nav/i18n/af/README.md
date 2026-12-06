# Deursigtige zwevende plafonnavigasiebalk

Deursigtige, randlose navigasiebalk met sygleuwe, wat outomaties inkrimp wanneer die skrolhouer na onder skrol en weer opduik wanneer dit na bo skrol.

## Gebruiksvoorbeeld

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parameters en teruggawes

- `dom`: die gashernode waaraan dit geheg word
- `scroll_view`: opsionele skrolhouer om te monitor; indien oorgedra, word inkrimping tydens afwaartse skrol en vertoning tydens opwaartse skrol geaktiveer
- Gee `[left, right, unmount]` terug: die linker- en regter-gleuehouders en die ontkoppelingsfunksie vir skoonmaak
