# Nedtrekksmeny for handlingar

Opna handlingane med triangelknappen. Menyen blir vist øvst i nettlesaren og kan plasserast i eit popup-vindauge eller ei rullande liste. Han blir automatisk lukka når du klikkar utanfor menyen eller rullar i lista.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Fleire handlingar', ['Omdøyp', 'Lag ei kopi'])
```

- `DropMenu` eignar seg for tekstbaserte handlingar. Ikonet og teksten i eitt enkelt element blir sentrerte saman. For menyar med fleire element blir breidda fastsett ut frå den lengste linja, og teksten blir venstrejustert.
- Kvart menyelement er `[callback, ikonklasse?]`. Dersom du sender med ein klasse, kan du bruke `.klasse > .Ico` til å stille inn ikonet.
- Den tredje parameteren er stilklassen til utløysarknappen. `DropMenu` brukar standard `BtnIco`.
- Kall `init(menyname, liste over menytekstar)` i `$i18n`-callbacken for å byte språk. Knappen og menyen delar same tilgjengelegheitsnamn, og det blir ikkje vist nokon tooltip ved hover.
- Bruk piltastane opp og ned til å opne menyen eller flytte fokus. Trykk Enter for å utføre, og Esc for å lukke og gå tilbake til utløysarknappen.
- Kall `unmount()` for å fjerne komponenten og lyttarane.

## Viktige punkt ved integrering

Oppgje først klikk-callbacken for kvart element. Bruk deretter `init(trigger, label_li)` til å setje knappenamnet og menyelementa i same rekkjefølgje. Når du berre byter språk, treng du berre å oppdatere etikettane. Ved avinstallering: kall `unmount()`.

## Parametrar og eksport

- Standardeksporten `DropMenu(dom, item_li, cls = 'BtnIco')` gjev attende `[init, unmount]`. Kvart element er `[pick, iconClass?]`, og `cls` er stilklassen til utløysarknappen.
- Namn-eksporten `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)` gjev attende `[init, buttons, unmount]`. `panel_cls` legg til ein klasse til panelet, `fit(menu, width, height)` justerer utforminga av det flytande panelet, og `nextRow(buttons, index, delta)` handterer piltast-flytting i eit grid med fleire rader.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` tek imot ein oppretta menyitemnode og returnerer `[init, unmount]`. Etter val blir menyen først lukka, og deretter blir `onPick(index)` kalla, medan den opphavlege native lenkja blir halden ved lag. Eksterne menyar kan brukast direkte med [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Ikonpanelet nyttar [DropGrid](https://webc.site/zh/ui/DropGrid), automatisk innsamla knappar nyttar [DropBar](https://webc.site/zh/ui/DropBar), og når du treng å markere det valde elementet, nyttar du [DropChoice](https://webc.site/zh/ui/DropChoice).
