# webc

Sustav funkcionalnih komponenti bez okvira i lanac alata za izgradnju koji obuhvaća Web i Lynx.

Svaka komponenta u zasebnom imeniku pohranjuje izvorni kod, stilove, višejezične stavke i ulaznu točku za pregled; faza izgradnje omogućuje izlaz u obliku izvornih ESM artefakata bez ovisnosti o npmu, koji se mogu izravno preuzeti i izmijeniti ili uvesti putem internetskog URL-a pomoću `import`.

Na temelju [oxc-parser](https://www.npmjs.com/package/oxc-parser) pozivi `$i18n` u vrijeme kompilacije prepisuju se u pristup jezičnim paketima po indeksu položaja, pa se pri promjeni jezika tekst u sučelju osvježava na mjestu bez ponovnog učitavanja stranice.

Tijekom razvoja stavke se učitavaju po potrebi po komponenti uz podršku vrućeg ažuriranja; zasebni paketi za objavu učitavaju odgovarajući jezik po potrebi po komponenti; izgradnja cijele stranice ujedinjava stavke po jeziku u datoteke s hešom sadržaja, koje se po želji mogu prenijeti u pohranu objekata ili zapisati u lokalni imenik.

## Vodič za razvoj

- [Tijek razvoja komponenti](./dev.md): arhitektura ponovne upotrebe u četiri sloja, kreiranje skela, pisanje logike i postupak prihvatne provjere
- [Smjernice za stilove i bezšavni dizajn](./styl.md): osnovni sustav `Lg`/`Bg`/`Btn`, sprečavanje sukoba klasa i smjernice za tekuće staklo
- [Vodič za pisanje demoa i debugiranje](./demo.md): pregled bez pozadinskog sloja, vruće osvježavanje i popis prihvatne provjere u pregledniku
- [Pravila za višezjezičnost u vrijeme kompilacije i dokumentaciju](./i18n.md): format zapisa, makro `$i18n`, reaktivno osvježavanje dinamičkih izvora podataka i prijevodi
- [Lynx vodič za prekrojno debugiranje](./lynx.md): preslikavanje primitiva na obje strane, automatska obrada kompatibilnosti CSS-a, SSE vruće osvježavanje i pregled na računalu/uređaju

## Instalacija

Globalna instalacija alata za naredbenu liniju (prvo instalirati [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Prilikom razvoja u izvorima ovog skladišta, nakon instalacije ovisnosti, brzo pokretanje putem skripti:

```sh
bun i
bun dev
bun test
```

## Korištenje

Stvorite komponentu, pokrenite pregled stranice za prikaz, u dva koraka izgradite zasebni paket komponente i preuzmite ga u potrošački projekt:

```sh
# Stvorite novu osnovnu strukturu komponente
webc new Alert

# Pokretanje pregleda prikazne postaje svih komponenti (preglednik: http://127.0.0.1:3000)
webc dev

# Pokretanje izoliranog debugiranja pojedinog komponente (preglednik: http://127.0.0.1:3000)
webc dev Copy

# Pokretanje Web + Lynx prekrojnog stvarno-vremenskog izgrađivanja i sučelja
webc dev Copy --lynx

# Istovremeno pokretanje desktop prozora Lynxtron i uključivanje vrućeg osvježavanja
webc dev Copy --desktop

# Izgradnja i lokalni pregled neovisne statičke prikazne postaje
webc site --preview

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

## Lynx pregled i sučelje

Nakon pokretanja `webc dev <ime_komponente> --lynx`, terminal istovremeno pokreće Web uslugu za razvoj i Lynx bundle uslugu:

- `http://127.0.0.1:3000` je Web stranica za pregled te komponente, može se odmah otvoriti u pregledniku za usporedbu stilova i interakcija.
- `http://127.0.0.1:3001/main.lynx.bundle` je binarni izvor namijenjen isključivo Lynx nativnom engineu za iscrtavanje; uobičajeni preglednik će ga samo preuzeti kao datoteku, a potrebno ga je učitati i pregledati kroz Lynx spremnik:
  - Lynxtron za računalo (podržava automatsko osvježavanje putem SSE kanala `/_webc_reload`, uvodni spremnik vidi u [main.js](../../desktop/lynxtron/main.js)):
    - Prilikom prvog korištenja prvo instalirajte ovisnosti za desktop spremnik: `cd desktop/lynxtron && bun i @lynx-js/lynxtron`
    - Zatim jednostavno pokrenite `webc dev Copy --desktop` (ili u skladištu `bun dev Copy --desktop`) za automatsko pokretanje desktop prozora
    - Ako je `--lynx` usluga već pokrenuta, možete ručno pokrenuti i povezati: `WEBC_LYNX_URL=http://127.0.0.1:3001/main.lynx.bundle desktop/lynxtron/node_modules/.bin/lynxtron desktop/lynxtron`
  - Lynx Explorer na telefonu ili emulaciji: otvorite LAN adresu koju je terminal ispisao `http://<LAN_IP>:3001/main.lynx.bundle` (na pravom uređaju `127.0.0.1` nije dostupan), ili generirajte QR kod s LAN adrese za pregled skeniranjem.
- Prilikom izgradnje za cilj `lynx`, alatni lanac dinamički učitava prilagodnike prema cilju, automatski razvija skraćenicu `inset` u pozicioniranje s četiri ruba te uklanja Lynx-nepodržane `-webkit-*`, atribute za Web progresivno poboljšanje i selektore `:focus-within` / `::-webkit-*`, postižući pakiranje bez upozorenja; detalji u [Lynx vodiču za prekrojno sučelje](./lynx.md).

## Struktura paketa

- [@webc.site/cli](../../pkg/cli/): alati za naredbeni redak, integriraju skele, sučelje, prijevode, dvokoračno izgrađivanje, preuzimanje bez npm-a i pakiranje cijele postaje
- [@webc.site/compile](../../pkg/compile/): kompilator apstraktnog sintaksnog stabla za `$i18n`, skener import ovisnosti i validator za kompilaciju `.nt` jezičnih paketa
- [@webc.site/i18n](../../pkg/i18n/): upravljanje stanjem za više jezika, globalna međustanica između instanci, emitiranje kroz kartice i runtime učitavanje na obje strane
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) dodatak za ujednačenu konfiguraciju izgrađivanja Web i [Lynx](https://lynxjs.org/), dinamičko učitavanje prilagodnika prema cilju, Lynx CSS procesor kompatibilnosti i posrednik prikazne postaje
- [@webc.site/web](../../pkg/web/): primitivi čvora preglednika temeljeni na `classList`, nativnom `<button>`, `AbortController` i pasivnim promatračima, te pregledna ploča i virtualni kolut za pomicanje
- [@webc.site/lynx](../../pkg/lynx/): poravnati primitivi čvoda za obje strane temeljeni na Lynx Element PAPI (uključujući preslikavanje klasa stanja na obje strane) i most između glavne i pozadinske niti

## Imenik komponente

- `ui/<ime_modula>/`: svi prvorazredni moduli koji se mogu neovisno citirati i preuzimati nalaze se ravno u [ui/](../../ui/):
  - Čisti JS alati (malim camelCase imenovanjem, npr. [key](../../ui/key/), [outTap](../../ui/outTap/), [route](../../ui/route/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [store](../../ui/store/)): sadrže samo `_.js` i `i18n/<jezik>/README.md`, bez `_.styl` i `demo/`; na prikaznoj postaji izravno se može pregledati način instalacije i dokumentacija
  - Osnovni stilovi (`Lg`, `Bg`, `Btn`): `_.js` uvozi samo vlastiti `_.styl` i ovisne osnovne stilove, bez ovisnosti o `@webc.site/web`
  - Interaktivne i tipografske komponente (velikim camelCase imenovanjem): sadrže `_.js`, `_.styl`, `i18n/<jezik>/README.md` i `demo/`; izvoze sučelje za pričvršćivanje čiste funkcije `(dom, ...args) => unmount`
  - `i18n/<jezik>/_.nt`: jednoslojne ravne stavke u obliku ključ–vrijednost s podrškom za interpolaciju predlozaka [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: neovisni ulaz za pregled, automatski se zanemaruje pri izgradnji neovisnog preuzmabilnog paketa; čisti JS moduli ne nude demo
- `site/`: sloj sastavljanja prikazne postaje komponenti, vidi [site/](../../site/); zadržava samo usmjeravanje, povlačenje podataka s `/ls` i `/doc` te kostur stranice, dok se sva opća interakcija i stanje ponovno koriste iz `ui/`

## Ugrađene komponente

### Osnovni stilovi

- [Bg](../../ui/Bg/): bezšavna svilenasta pozadina s mekom svjetlosnom sjajem
- [Btn](../../ui/Btn/): ujednačen sustav gumba u tekućem staklu
- [Lg](../../ui/Lg/): osnovni materijal i dizajnerski tokeni u tekućem staklu

### Interaktivne komponente

- [Back](../../ui/Back/): okrugli gumb za povratak od matiranog stakla
- [Box](../../ui/Box/): modalni iskačeni okvir (podržava masku, gumb za zatvaranje i zatvaranje tipkom Esc)
- [Card](../../ui/Card/): bezšavne kartice i popisi od matiranog stakla
- [Copy](../../ui/Copy/): ikona-gumb za kopiranje jednim dodirom (s mjehurcem za obavijest i automatskim vraćanjem)
- [I18n](../../ui/I18n/): gumb za promjenu jezika i virtualni kolut za pomicanje s popiskom za odabir
- [Nav](../../ui/Nav/): prozirna lebdeća navigacijska traka fiksirana na vrh
- [Pop](../../ui/Pop/): lagani stakleni lebdeći mjehurić za obavijesti
- [Scroll](../../ui/Scroll/): lagani dvostrani virtualni preklopljeni kontejner za kolut pomicanja
- [Search](../../ui/Search/): globalna središnja ploča za pretragu (podržava promjenu jezika bez osvježavanja)
- [Select](../../ui/Select/): selektor u tekućem staklu za padajući popis (podržava dinamičko osvježavanje stavki)
- [Tab](../../ui/Tab/): komponenta za prebacivanje kartica (podržava bezšavne udubljene kutove i trajno stanje)
- [Toast](../../ui/Toast/): slojevita lagana traka za obavijesti (podržava uobičajeno i stanje pogreške)

### Sadržaj i tipografija

- [Code](../../ui/Code/): svijli kontejner za prikaz koda s kopiranjem jednim dodirom
- [H1](../../ui/H1/): centralni metalni gradijent naslova
- [Md](../../ui/Md/): lagani i siguran Markdown element za prikaz
- [O](../../ui/O/): plavi okrugli prsten – podnaslov sekcije

### Čisti JS alati

- [key](../../ui/key/): utvrđivanje tipkovničkog stanja ulaznih podataka i pokretanje za dostupnost
- [outTap](../../ui/outTap/): promatrač klice izvan elementa
- [route](../../ui/route/): lagano History API usmjeravanje za jednonu stranu
- [rx](../../ui/rx/): minimalni responzivni kontejner za vrijednosti i izvedene pretplate
- [scrollHide](../../ui/scrollHide/): skrivanje pri pomicanju prema dolje i prikaz pri pomicanju prema gore
- [store](../../ui/store/): lokalno trajno čitanje i pisanje ključ-valor parova

## Testiranje i provjeravanje

Pokretanjem `bun test` u korijenskom direktoriju skladišta pokreće se kompletan set testova, koji pokrivaju:

- kompilacijsko prepisivanje `$i18n`, skeniranje ovisnosti i validacija `.nt`
- Web i Lynx dvostrani headless runtime komponenti (uključujući prekoblno promatranje jezika i trajno spremanje klasa stanja)
- pakiranje Lynx `main.lynx.bundle` za sve `ui/` komponente bez upozorenja
- dvokoračno distribucijsko izgrađivanje (`dl` -> `pub` -> `add`), CLI tijek i izgradnja neovisne statičke prikazne postaje

## Postavke prevođenja

Pri izvršavanju `webc tran` ili prijenosu `--tran` u naredbi za izgradnju, `.nt` stavke i dokumentacija prevode se putem [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Primjer [i18n.nt](../../i18n.nt) u korijenskom direktoriju skladišta:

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

Opis sučelja pojedinih podpaketa i potpuni popis parametara naredbenog retka vidi u [CLI dokumentaciji](../../pkg/cli/i18n/zh/README.md).
