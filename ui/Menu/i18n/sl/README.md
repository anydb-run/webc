# Zlepjen matirani stranski navigacijski meni

Brezšivni stropni stranski navigacijski panel iz tekočega stekla (brez zunanjih senc), ki se prek `var(--nav-top, 68px)` gladko poveže z zgornjim navigacijskim vnosom ter se ob njegovem zvišanju ali skritju premika in omejuje njegova vidna višina; vključuje ločilno črto za naslove, večstopenjsko zamikanje (`.L3`) in modro levo kazalno črto za trenutno stanje, podpira pa tudi dinamično upodabljanje CSR ter postopno hidratizacijo SSG.

## Ključne točke povezave

Predajte seznam `[label, href, active, level]`, da ohranite izvorno vedenje povezav. Za notranjo navigacijo predajte `onPick(href, index, label)`; izbrani element se najprej posodobi. Za obstoječe statične menije lahko neposredno uporabite `menuHydrate` za vezavo. Ob odstranitvi pokličite ustrezno funkcijo za čiščenje.

## Primer uporabe

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokumentacija', [
  ['Hitri začetek', '#start', true],
  ['Struktura vsebine', '#tree', false, 3]
])

// Statično izrisovanje s postopno hidratizacijo DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri in izvozi

- `Menu(dom, onPick = null, cls = '')` priklopi stransko vrstico in vrne `{ root, init, setActive, unmount }`. `cls` se doda razredu korenskega vozlišča.
- `init(title, item_li)` sinhronizirano posodobi naslov in seznam povezav. Vsak element je `[label, href, active?, level?]`; če je `level` večji od 2, se uporabijo razredi za zamik, kot je `.L3`, sicer se element obravnava kot element prve ravni. Če je naslov prazna niza, se vrstica z naslovom skrije.
- `setActive(indexOrHref)` posodobi trenutni element glede na indeks, ki se začne pri nič, ali naslov povezave, ter se pomakne do vidnega položaja.
- Ko predáte `onPick(href, index, label)`, se ob kliku na povezavo najprej posodobi trenutni element, prepreči se izvorno skokanje in izvede klic nazaj; po vrnitvi klica aplikacija odloči o nadaljnji navigaciji.
- Imenovani izvoz `menuHydrate(root, onPick = null)`: neposredno prevzame vnaprej izrisano vozlišče `.Menu` in vrne `[setActive, unmount]`. Če vozlišču manjka `.MenuList`, se vrne prazna funkcija za ukrepanje.
