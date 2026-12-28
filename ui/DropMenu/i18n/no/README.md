# Nedtrekksmeny for handlinger

Bruk trekantknappen for å utvide handlinger. Menyen vises øverst i nettleseren og kan plasseres i et popup-vindu eller en rullbar liste. Den lukkes automatisk når du klikker utenfor menyen eller ruller i listen.

```js
const [init, unmount] = DropMenu(dom, [[rename], [duplicate]], 'BtnC')
init('Flere handlinger', ['Omdøp', 'Lag kopi'])
```

- `DropMenu` egner seg for tekstbaserte handlinger. Ikonet og teksten for ett enkelt element sentreres sammen. En meny med flere elementer får bredde basert på den lengste raden, og teksten er venjestilt.
- Hvert menyelement er `[callback, ikonklassenavn?]`. Hvis du oppgir et klassenavn, kan du angi ikonet med `.klassenavn > .Ico`.
- Den tredje parameteren er stilklassen for utløserknappen. `DropMenu` bruker `BtnIco` som standard.
- Kall `init(menyNavn, menyTekstListe)` i `$i18n`-callbacken for å bytte språk. Knappen og menyen bruker samme tilgjengelighetsnavn, og det vises ingen tekstboble ved føring.
- Bruk piltastene opp og ned for å åpne menyen eller flytte fokus, trykk Enter for å utføre, og trykk Esc for å lukke og returnere til utløserknappen.
- Kall `unmount()` for å fjerne komponenten og alle lytterne.

## Viktige punkter for integrering

Oppgi først klikk-callbacken for hvert element. Bruk deretter `init(trigger, label_li)` til å angi navn på knappen og menyelementene i samme rekkefølge. Ved bare språkbytte trenger du bare å angi etikettene på nytt. Kall `unmount()` ved avmontering.

## Parametere og eksport

- Standardeksporten er `DropMenu(dom, item_li, cls = 'BtnIco')`, som returnerer `[init, unmount]`. Hvert element er `[pick, iconClass?]`, og `cls` er stilklassen for utløserknappen.
- Namnedeksporten er `dropMount(dom, item_li, cls, panel_cls = '', fit, nextRow)`, som returnerer `[init, buttons, unmount]`. `panel_cls` legger til en klasse for panelet, `fit(menu, width, height)` justerer layouten til flytepanelet, og `nextRow(buttons, index, delta)` håndterer navigering med piltaster i et flerrekkerutenett.
- `dropBind(dom, item_li, cls, panel_cls, onPick?, fit?, nextRow?)` tar imot et allerede opprettet menyelement og returnerer `[init, unmount]`. Etter et valg foldes menyen først sammen, og deretter kalles `onPick(index)`, samtidig som den opprinnelige native lenken bevares. Eksterne lenkemenyer kan brukes direkte med [LinkMenu](https://webc.site/zh/ui/LinkMenu).

Ikonpanelet bruker [DropGrid](https://webc.site/zh/ui/DropGrid), automatisk sammenleggbar knappelinje bruker [DropBar](https://webc.site/zh/ui/DropBar), og hvis du trenger å markere det aktuelle elementet, bruker du [DropChoice](https://webc.site/zh/ui/DropChoice).
