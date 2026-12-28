# Kartat dhe listat me xham mat pa kufi

Karta lidhjesh/veprimeve me teksturë xhami gjysmëtransparente dhe lista me rrjetë të përshtatshme; gjatë mbajtjes së treguesit mbi to, në anën e djathtë shfaqet një shigjetë e hollë dhe mbështetet dallimi i gjendjes së aktivizuar。

## Pika kryesore të integrimit

Kur thërrullni `Card(dom)` për ta montuar dhe më pas përdorni `init(item_li, index?)` për të shfaqur lidhje të zakonshme, shfletuesi merret me kalimin. Pas kalimit të `onPick(item, index)`, klikimi fillimisht ndërron elementin e përzgjedhur, pastaj i përcjell elementin origjinal dhe indeksin funksionit të kthimit, ku aplikacioni trajton navigimin. Përdorni `setActive(-1)` për të hequr theksimin; kur largoheni nga faqja, thërrullni `unmount()`.

## Shembull përdorimi

```js
const [init, setActive, unmount] = Card(host, openCard)
init([['Copy', 'Kopjim me një klikim', '/Copy']], 0)
```

## Parametrat dhe eksportet

- `Card(dom, onPick?)` kthen `[init, setActive, unmount]`. Çdo element është `[name, brief, href?]`. Kur `init` lë jashtë indeksin, ruhet pozicioni i përzgjedhur që mbetet i vlefshëm.
- Eksporti me emërtim `cardOne(dom, name, brief, href, onTap)`: ngarkon një kartë të vetme dhe kthen `unmount()`
- `.Card > .Name` përdor një shpërndarje fleksible horizontale dhe lejon kthimin në rresht, për të lehtësuar shfaqjen e etiketave të statusit njëra mbrambas tjetrës afër titullit
- `.Card.Draft`: varianti i gjendjes së skicës, me kornizë të hollë me vijë të ndërprerë të ngjyrës ambar dhe sfond xhami i ngrohtë i çelët, për dallimin e elementëve të papublikuar në mënyrën e zhvillimit
