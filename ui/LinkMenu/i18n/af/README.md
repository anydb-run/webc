# Kopbalk-buitelinks-menu

Plaas kodebergingplatforms, sosialemediarekeninge of ander buitelinks in dieselfde knoppie. Elke skakel word in 'n nuwe oortjie oopgemaak; jy kan ook die adres met die blaaier se regtermuismenu kopieer.

```js
const [init, unmount] = LinkMenu(nav, [
  ['github', 'https://github.com/anydb-run/webc'],
  ['atomgit', 'https://atomgit.com/anydb/webc']
])
```

- `LinkMenu(dom, link_li)` vertoon die skakels in die volgorde waarin hulle oorgedra word. Elke item is `[sleutelnaam, adres]`; dra asseblief betroubare HTTP- of HTTPS-adresse oor.
- 'n Leë lys vertoon nie die knoppie nie. As daar net een item is, open die ikoon die skakel direk wanneer daarop geklik word. By verskeie items, klik op die knoppie of druk die op- en af-pyle om die menu uit te vou; kies dan met die pyle en druk Enter om te open. Druk Esc om die menu toe te vou en die fokus terug na die knoppie te verskuif.
- `github` en `atomgit` het ingeboude ikone en platformname. Ander sleutels vertoon standaard die kettingikoon en die sleutelnaam. Die sleutelnaam is ook die CSS-klasnaam van die skakel; jy kan `--link-icon: url('./svg/bsky.svg')` stel met `:is(.LinkMenu.bsky, .LinkMenu .bsky)`.
- Jy kan `init(menunaam, lys_van_skakelname)` binne die `$i18n`-terugroepfunksie aanroep om die name in die oorspronklike volgorde by te werk en die fokus te behou. As die lys van skakelname weggelaat word, word die standaardname gebruik. Vir 'n enkele skakel word die eerste item in die lys as die knoppienaam gebruik.
- `unmount()` vou die menu toe, verwyder die nodus en luisteraars, en kan herhaaldelik aangeroep word.
