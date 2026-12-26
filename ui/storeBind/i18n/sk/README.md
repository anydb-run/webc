# Dvojcestné prepojenie lokálneho úložiska so stavom stránky

V prehliadači viažte reťazce podľa názvu kľúča. Opäť použite [store](https://webc.site/zh/ui/store) na čítanie a zápis do localStorage, [rx](https://webc.site/zh/ui/rx) na synchronizáciu inštancií na rovnakej stránke a [dom](https://webc.site/zh/ui/dom) na zdieľanie počúvateľa storage naprieč kartami.

```js
const [save, unbind] = storeBind('draft:title', (value) => {
  input.value = value
})
const off = $on(input, 'input', () => save(input.value))
const unmount = $un([unbind, off])
```

- `storeBind(key, apply)` prijme neprázdny názov kľúča a funkciu na aktualizáciu. Pri prvom viazaní sa okamžite zavolá `apply(value)`. Ak neexistuje záznam alebo úložisko nie je dostupné, odovzdá sa prázdny reťazec.
- `save(value)` zapíše reťazec a upozorní ostatné rovnomenové väzby, bez spätného zápisu do iniciovateľa. Duplicitné hodnoty sa neoznámia. Pri zmene alebo odobratí záznamu v inej karte sa kľúč prečíta znova.
- Rôzne polia používajú rôzne názvy kľúčov. Aj keď nie je k dispozícii úložisko, stále je možné synchronizovať pripojené instancie na aktuálnej stránke.
- `unbind()` zruší väzbu a deaktivuje zapisovaciu funkciu vrátenú touto operáciou. Je možné ju volať opakovaně.
