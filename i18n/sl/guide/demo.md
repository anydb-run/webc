# Vodič za pripravo in odpravljanje napak pri predstavitvah

Vsaka komponenta ima v `ui/<Comp>/demo/` samostojen pregled brez zaledne odvisnosti in s podporo več jezikom, kar olajša samostojno odpravljanje napak in avtomatizirano preverjanje v brskalniku.

## 1. Pravila priprave predstavitev (`ui/<Comp>/demo/`)

- Vhodna datoteka `demo/_.js` izvaža čisto funkcijo `(dom) => unmount`; ob odstranjevanju z `$unRoot(wrap, [...])` počisti komponento, naročnino na `i18n` in vozlišča DOM.
- Besedilo predstavitve se piše v `demo/i18n/zh/_.nt` in se prek `$i18n` osvežuje na mestu (prepovedano je trdo kodiranje nizov v naravnem jeziku; prav tako ni dovoljeno v komponenti brez mape `demo/i18n/` ponovno uporabljati datoteko `_.nt` iz same komponente).
- Za postavitev splošnih vsebnikov naj se prednostno ponovno uporabi [ui/_demo](../../../ui/_demo/_.js) (npr. `DemoRow`, `DemoCol`, `DemoMsg`); izključne slogovne predloge predstavitve komponente se pišejo v `demo/_.styl`. Prepovedano je razdalje, ozadja ali okvirje, namenjene predstavitvi, vračati v datoteko `_.styl` same komponente.
- V `demo/_.styl` ni dovoljeno uporabljati `@import '../_.styl'` ali uvažati datotek iz drugih komponent; predstavljana komponenta in njene odvisnosti se uvozijo prek JS `import`.
- Z simuliranimi podatki prikažite ključna stanja in tipične interakcije ter se izogibajte ponavljajočim se in odvečnim elementom:
  - V predstavitvi ne ponavljajte imena komponente, dolgih opisov ali gumba za preklop jezika (kitajščina / angleščina).
  - V zgornji vrstici mesta je že integrirana funkcija [I18n](../../../ui/I18n/); pri samostojnem odpravljanju napak v komponenti z ukazom `bun dev <Comp>` bo [dev.js](../../../pkg/cli/src/cmd/dev.js) samodejno v zgornjem desnem kotu priklopila globalni preklopnik jezika.
  - Komponente vrste modalnega pojavnega okna (npr. [Box](../../../ui/Box/)) se sprožijo s klikom na gumb in se ob namestitvi ne smejo samodejno prikazati ter zakriti celotne strani.

## 2. Ukazi za lokalno odpravljanje napak

- Zaženite pregled celotne knjižnice (ob dodajanju ali spreminjanju komponent in zapisov v `ui/` se kazalo samodejno ponovno ustvari, spremembe pa se vroče osvežijo):

```sh
bun dev
```

- Zaženite izolirani pregled posamezne komponente (podprto je HMR in vroče posodabljanje zapisov):

```sh
bun dev Copy
```

- V brskalniku vedno uporabite `http://127.0.0.1:3000` (uporabite `127.0.0.1`, ne `localhost`).

## 3. Seznam za preverjanje v brskalniku

- Preverite, da v konzoli in omrežnih zahtevah ni napak 4xx/5xx ali izjem skriptov.
- Tako na namizju (`1280x800`) kot na mobilni napravi (`390x844`) ne sme biti vodoravne drsne vrstice, ki bi prelivala.
- Ob preklopu med različnimi jeziki (npr. kitajščino, angleščino, japonščino in arabščino z desno usmerjenim besedilom RTL) se naslov predstavitve, gumbi in besedilo stanja sinhronizirano osvežijo na mestu.
- Zavihki, spustni seznami, odpiranje pojavnih oken, zapiranje z Esc ali prekrivno plastjo, povratne informacije ob kopiranju, iskanje in filtriranje ter navigacija s tipkovnico morajo delovati pravilno.
- Robovi seznamov kartic, vhodnih polj, kodnih blokov in ikonskih gumbov morajo biti poravnani, besedilo pa se ne sme stisniti ali prelomiti v novo vrstico.
