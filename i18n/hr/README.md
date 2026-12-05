# webc

Sustav funkcionalnih komponenti bez okvira i lanac alata za izgradnju koji obuhvaća Web i Lynx.

Svaka komponenta u zasebnom imeniku pohranjuje izvorni kod, stilove, višejezične stavke i ulaznu točku za pregled; faza izgradnje omogućuje izlaz u obliku izvornih ESM artefakata bez ovisnosti o npmu, koji se mogu izravno preuzeti i izmijeniti ili uvesti putem internetskog URL-a pomoću `import`.

Na temelju [oxc-parser](https://www.npmjs.com/package/oxc-parser) pozivi `$i18n` u vrijeme kompilacije prepisuju se u pristup jezičnim paketima po indeksu položaja, pa se pri promjeni jezika tekst u sučelju osvježava na mjestu bez ponovnog učitavanja stranice.

Tijekom razvoja stavke se učitavaju po potrebi po komponenti uz podršku vrućeg ažuriranja; zasebni paketi za objavu učitavaju odgovarajući jezik po potrebi po komponenti; izgradnja cijele stranice ujedinjava stavke po jeziku u datoteke s hešom sadržaja, koje se po želji mogu prenijeti u pohranu objekata ili zapisati u lokalni imenik.

## Instalacija

Globalna instalacija alata za naredbenu liniju (prvo instalirati [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Korištenje

Stvorite komponentu, pokrenite pregled stranice za prikaz, u dva koraka izgradite zasebni paket komponente i preuzmite ga u potrošački projekt:

```sh
# Stvorite novu osnovnu strukturu komponente
webc new Alert

# Pokrenite pregled stranice za prikaz svih komponenti
webc dev

# Pokrenite izolirano ispitivanje pojedinačne komponente (po želji uključite Lynxov tok za ispitivanje)
webc dev Copy --lynx

# Prvi korak: izgradite čitljive, preuzimljive komponente bez ovisnosti o npmu u dist/dl
webc dl

# Drugi korak: iz dist/dl izgradite dvoslojni paket za uvoz putem internetskog URL-a i objavu na npmu u dist/pub
webc pub

# Preuzmite komponente i njihove ovisnosti bez npma s CDN-a ili lokalnog imenika u src/ui (bez izmjene package.json)
webc add Copy Toast -o src/ui

# Izgradite proizvodne resurse cijele stranice i jezične pakete s hešom sadržaja
webc build --target all
```

Artefakte izgrađene u drugom koraku možete izravno uvesti putem internetskog URL-a u pregledniku ili prednjem kodu:

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
```

## Struktura paketa

- [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli): alat za naredbenu liniju koji integrira osnovnu strukturu, ispitivanje, prevođenje, izgradnju u dva koraka, preuzimanje bez npma i postupak pakiranja cijele stranice
- [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile): kompajler apstraktne sintaktičke stablenice za `$i18n`, skener ovisnosti pri uvozu te provjeravač kompilacije jezičnih paketa `.nt`
- [@webc.site/i18n](https://www.npmjs.com/package/@webc.site/i18n): upravljanje višestrukim jezicima, globalna sabirnica između instanci, emitiranje između kartica i učitavač za radno vrijeme na oba kraja
- [@webc.site/rsbuild](https://www.npmjs.com/package/@webc.site/rsbuild): [Rsbuild](https://rsbuild.dev/) dodatak i posrednički softver za stranicu za prikaz koji objedinjuje postavke izgradnje za Web i [Lynx](https://lynxjs.org/)
- [@webc.site/web](https://www.npmjs.com/package/@webc.site/web): izvorne operacije s čvorovima u pregledniku, umetanje stilova, povezivanje događaja, međuspremnika i virtualnih traka za pomicanje
- [@webc.site/lynx](https://www.npmjs.com/package/@webc.site/lynx): izvorne operacije s čvorovima usklađenima na oba kraja na temelju Lynx Element PAPI-ja te most između glavne i pozadinske niti
- [@webc.site/rx](https://www.npmjs.com/package/@webc.site/rx): minimalistički spremnik reaktivnih vrijednosti zasnovan na čistim funkcijama i izvorne operacije za izvedene pretplate

## Imenik komponente

Svaka komponenta nalazi se u `ui/<naziv komponente>/` i sadržava sve resurse za radno vrijeme i dokumentaciju:

- `_.js`: glavni ulaz komponente, izvozi funkciju za pričvršćivanje `(dom, ...args) => unmount`
- `_.styl`: stilovi u [Stylus](https://stylus-lang.com/), napisani u opsegu korijenskog imena klase komponente, bez `@import` između komponenti
- `i18n/<jezik>/_.nt`: jednoslojne ravne stavke u obliku ključ–vrijednost s podrškom za interpolaciju predlozaka [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
- `i18n/<jezik>/README.md`: dokumentacija komponente, pri čemu se naslov iz prvog retka koristi kao sažetak u indeksu stranice za prikaz
- `demo/`: zasebna ulazna točka za pregled, automatski se zanemaruje pri izgradnji zasebnog preuzimljivog paketa

## Ugrađene komponente

- [Box](https://atomgit.com/anydb/webc/tree/main/ui/Box): kontejnerska kartica s oznakama i višerednim opisom
- [Copy](https://atomgit.com/anydb/webc/tree/main/ui/Copy): gumb za kopiranje jednim klikom, sa statusnim oznakama i automatskim vraćanjem u početno stanje
- [I18n](https://atomgit.com/anydb/webc/tree/main/ui/I18n): padajući odabir jezika
- [Scroll](https://atomgit.com/anydb/webc/tree/main/ui/Scroll): prilagodljiv kontejner s plutajućom trakom za pomicanje za različite platforme
- [Tab](https://atomgit.com/anydb/webc/tree/main/ui/Tab): ploča s karticama za prebacivanje stanja
- [Toast](https://atomgit.com/anydb/webc/tree/main/ui/Toast): laka obavijest na vrhu, s podrškom za automatsko zatvaranje, zamjenu u redu i zatvaranje pritiskom na Esc

## Postavke prevođenja

Pri izvršavanju `webc tran` ili prijenosu `--tran` u naredbi za izgradnju, `.nt` stavke i dokumentacija prevode se putem [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Primjer datoteke `i18n.nt` u korijenskom imeniku spremišta:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: glob uzorak za imenike koje treba skenirati radi prevođenja
- `from`: kod izvornog jezika
- `to`: popis kodova ciljnog jezika; ako se izostavi, prevodi se na sve ugrađene ciljne jezike alata

Detaljne opise sučelja pojedinačnih podpaketa i cjelovit popis parametara naredbene linije potražite u dokumentaciji za [@webc.site/cli](https://www.npmjs.com/package/@webc.site/cli).
