# Vodič za pripravo in odpravljanje napak pri predstavitvah

Vsaka komponenta ima v `ui/<Comp>/demo/` samostojno predogledno okolje brez zaledne povezave in z prilagoditvijo na več jezikov, kar olajša samostojno odpravljanje napak ter avtomatizirano preverjanje v brskalniku.

## 1. Pravila priprave predstavitev (`ui/<Comp>/demo/`)

- Vhodna datoteka `demo/_.js` izvaža čisto funkcijo `(dom) => unmount`; ob odstranjevanju z `$un([...], () => $rm(dom, wrap))` počisti komponento, naročnine na `i18n` in vozlišča DOM.
- Besedilo predstavitve se piše v `demo/i18n/zh/_.nt` in se prek `$i18n` osvežuje na mestu (trdno kodiranje nizov v naravnem jeziku je prepovedano; prav tako ni dovoljeno v komponentah brez mape `demo/i18n/` ponovno uporabljati datoteko `_.nt` iz same komponente).
- Za postavitev splošnih vsebnikov prednostno ponovno uporabite [ui/_demo](../../ui/_demo/_.js) (npr. `DemoRow`, `DemoCol`, `DemoMsg`); slogi, poseben za predstavitev komponente, se pišejo v `demo/_.styl`. Razmike, ozadja ali okvirje, namenjene predstavitvi, ni dovoljeno vračati v datoteko `_.styl` same komponente.
- V `demo/_.styl` ni dovoljeno uporabljati `@import '../_.styl'` ali uvažanja slogov med komponentami; predstavljana komponenta in njene odvisnosti se morajo uvoziti prek JS `import`.
- Z simuliranimi podatki prikažite ključna stanja in značilne interakcije ter se izogibajte ponavljajočim in odvečnim elementom:
  - V predstavitvi ne ponavljajte imena komponente, dolgih opisov ali gumba za preklop jezika »kitajščina / angleščina«.
  - V zgornji vrstici mesta je že integrirana funkcija [I18n](../../ui/I18n/); pri samostojnem odpravljanju napak v komponenti z ukazom `bun dev <Comp>` bo [dev.js](../../pkg/cli/src/cmd/dev.js) samodejno v zgornjem desnem kotu prikazal globalni preklopnik jezika.
  - Komponente s pojavnimi okni (npr. [Box](../../ui/Box/)) se morajo sprožiti s klikom na gumb; ob namestitvi se ne smejo samodejno odpreti in zakriti celotne strani.

## 2. Ukazi za lokalno odpravljanje napak

- Zaženite predogled celotnega mesta knjižnice (ob dodajanju ali spreminjanju komponent in jezikovnih zapisov v `ui/` se kazalo samodejno ponovno ustvari, spremembe pa se vroče osvežijo):

```sh
bun dev
```

- Zaženite izolirani predogled posamezne komponente (podpira HMR in vroče osveževanje jezikovnih zapisov):

```sh
bun dev Copy
```

- V brskalniku vedno uporabite `http://127.0.0.1:3000` (uporabite `127.0.0.1`, ne `localhost`).

## 3. Seznam za preverjanje v brskalniku

- Preverite, da v konzoli in omrežnih zahtevah ni napak 4xx/5xx ali izjem skriptov.
- Tako na namizju (`1280x800`) kot na mobilni napravi (`390x844`) naj ne pride do vodorane drsenja zaradi pretiranega vsebina.
- Ob preklopu med jeziki (npr. kitajščina / angleščina / japonščina / arabščina RTL) se naslovi predstavitev, gumbi in besedila stanja sinhronizirano osvežijo na mestu.
- Zavihki, spustni seznami, odpiranje pojavnih oken, zapiranje s tipko Esc ali prekrivnim slojem, povratne informacije ob kopiranju, iskanje, filtriranje in navigacija s tipkovnico morajo delovati pravilno.
- Robovi seznamov kartic, vhodnih polj, kodnih blokov in ikoničnih gumbov morajo biti poravnani; besedilo se ne sme stisniti ali nepričakovano prelomiti.
