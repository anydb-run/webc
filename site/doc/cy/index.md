# WebC

Cydrannau Gwe ffwythiannol eithafol, amlieithoeg ar adeg cysylltiad heb gost gweithrediad, ac peiriant gwefannau statig HTML + ynysolion deinamig.

## Dyluniad craidd

- Dim ymwneud â fframwaith ar adeg gweithredu: dim ond ffwythiannu pur y mae cydrannau'n eu allforio `(dom, ...args) => unmount`, gan reoli'r DOM brodorol yn uniongyrchol drwy frawddegau `$` manwl
- Macro `$i18n` ar adeg cysylltiad: yn ystod y cam adeiladu, mae testun amlieithog yn cael ei gysylltu'n uniongyrchol yn slotiau rhifol ac yn faciau iaith wedi'u rhannu ar alw gyda choyst cloau iawn
- Cadwyn dosbarthu heb ddibyniaethau: mae `webc dl` a `webc pub` yn cynhyrchu cod craidd cydrannau heb orfod gosod npm, a ellir eu mewnforio'n uniongyrchol drwy URL ESM porwr neu eu defnyddio drwy gopi leol
- Blaenoriaeth statig, ynysolion deinamig (SSG + Islands): mae prif ddogfennau, llywio, catalog cydrannau a MathML fformiwlâu yn cael eu cynhyrchu'n uniongyrchol fel HTML semantig cyflawn ar adeg adeiladu; mae chwiliadu, newid iaith, copïo cod a sbosbwd cydrannau yn cael eu gwella'n raddol gan ynysolion ysgafn

> [!TIP]
> Rhowch `bun dev` yn y terminal i rhagolwg byw o'r safle hon ar `http://127.0.0.1:3000`, gyda chefnogaeth at ddiweddaru'n poeth ar gyfer ffeiliau `.md`, `.pug` a `.nt`.

## Dechrau'n gyflym

```sh
bun dev
bun site --ext .html --preview
```
