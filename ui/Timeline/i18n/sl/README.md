# Navigacijska časovna os z letniki za kartice datumov

Seznam kartic z datumom, razporejenih po letih, namenjen seznamu blogovskih objav in dnevniku različic; na namizju je prikazan kot prilepljena stranska vrstica, na ozkih zaslonih (`<= 860px`) pa se preoblikuje v običajen seznam polne širine strani. Podpira CSR upodabljanje in statično hidracijo SSG.

## Ključne točke integracije

Časovnica uporablja seznam skupin kot vir podatkov. Ko se posreduje `onPick(href, name)`, aplikacija sama izvede preusmeritev. `init(title, group_li)` sinhrono posodobi naslov, skupine let in skupno število. `setActive(indexOrHref)` posodobi samo trenutni element. Pri statičnih straneh je treba klicati le `timelineHydrate(root)`, da prevzame filtriranje po oznakah.

## Primer uporabe

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blog', [
  ['2026', [['Izid pogona', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Postopna hidracija statičnega DOM-a (spustni meni za filtriranje z oznakami)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametri in izvozi

- `Timeline(dom, onPick = null, extraRender = null)` vrne `[init, setActive, unmount]`.
- `init(title, group_li)` posodobi naslov, skupine in število. Vsaka skupina je `[leto, seznam člankov]`, vsak članek pa `[naslov, datum, povezava, ali je izbran, datum ISO]`; povezava je privzeto prazen niz, izbira privzeto false, če je datum ISO izpuščen, pa se uporabi prikazano besedilo datuma.
- `setActive(indexOrHref)` posodobi trenutni element glede na indeks od nič ali naslov povezave. Ko se posreduje `onPick(href, name)`, klik na kartico prepreči izvorno preusmeritev in sproži povratni klic; po vrnitvi povratnega klica o navigaciji odloči aplikacija.
- `extraRender(act)` ob prvi namestitvi prejme vozlišče območja dejanj, kamor je mogoče dodati gumbe ali komponente, in vrne funkcijo za čiščenje.
- Imenovani izvoz `timelineHydrate(root)`: hidrira spustni meni `.TagFilter`, izrisan neposredno s SSR, v `ui/TagFilter`, glede na `data-tag` kartice skrije neujemajoče se kartice in prazna leta ter vrne funkcijo za razmontažo.
